import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { documents, glossaryTerms, quizQuestions, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { getCurrentUser } from "@/lib/session";
import { processDocumentWithEngine } from "@/lib/engine";
import OpenAI from "openai";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const rows = await db
    .select()
    .from(documents)
    .where(eq(documents.userId, user.id))
    .orderBy(desc(documents.createdAt));

  return NextResponse.json({ documents: rows });
}

async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: new Uint8Array(buffer) });
  try {
    const result = await parser.getText();
    return result.text || "";
  } finally {
    await parser.destroy?.();
  }
}

async function extractTextFromImage(buffer: Buffer, mimeType: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("no_ocr_engine_configured");
  }
  const client = new OpenAI({ apiKey });
  const base64 = buffer.toString("base64");

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_VISION_MODEL || "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Extrais fidèlement tout le texte visible sur cette image de cours universitaire (manuscrit ou imprimé). Réponds uniquement avec le texte brut extrait, sans commentaire.",
          },
          {
            type: "image_url",
            image_url: { url: `data:${mimeType};base64,${base64}` },
          },
        ],
      },
    ],
    temperature: 0,
  });

  return completion.choices[0]?.message?.content || "";
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  if (user.credits <= 0) {
    return NextResponse.json({ error: "not_enough_credits" }, { status: 402 });
  }

  const formData = await req.formData();
  const title = String(formData.get("title") || "").trim() || "Cours sans titre";
  const moduleName = String(formData.get("moduleName") || "").trim();
  const sourceLocale = String(formData.get("sourceLocale") || "fr");
  const mode = String(formData.get("mode") || "text");
  const pastedText = String(formData.get("text") || "");
  const file = formData.get("file") as File | null;

  let rawText = "";
  let sourceType = "text";

  try {
    if (mode === "text") {
      rawText = pastedText;
      sourceType = "text";
    } else if (mode === "pdf" && file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      rawText = await extractTextFromPdf(buffer);
      sourceType = "pdf";
    } else if (mode === "image" && file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      rawText = await extractTextFromImage(buffer, file.type || "image/jpeg");
      sourceType = "image";
    }
  } catch (err) {
    console.error("extraction_failed", err);
    return NextResponse.json({ error: "extraction_failed" }, { status: 422 });
  }

  if (!rawText || rawText.trim().length < 10) {
    return NextResponse.json({ error: "empty_content" }, { status: 400 });
  }

  const [doc] = await db
    .insert(documents)
    .values({
      userId: user.id,
      title,
      moduleName: moduleName || null,
      sourceType,
      sourceLocale,
      originalText: rawText,
      status: "processing",
    })
    .returning();

  try {
    const result = await processDocumentWithEngine(rawText, sourceLocale);

    await db
      .update(documents)
      .set({
        cleanedText: result.cleanedText,
        summaryAr: result.summaryAr,
        summaryFr: result.summaryFr,
        summaryEn: result.summaryEn,
        status: "done",
        engine: result.engine,
      })
      .where(eq(documents.id, doc.id));

    if (result.glossary.length > 0) {
      await db.insert(glossaryTerms).values(
        result.glossary.map((g, idx) => ({
          documentId: doc.id,
          termFr: g.termFr,
          termAr: g.termAr,
          termEn: g.termEn,
          definitionFr: g.definitionFr,
          definitionAr: g.definitionAr,
          definitionEn: g.definitionEn,
          position: idx,
        }))
      );
    }

    if (result.quiz.length > 0) {
      await db.insert(quizQuestions).values(
        result.quiz.map((q, idx) => ({
          documentId: doc.id,
          questionAr: q.questionAr,
          questionFr: q.questionFr,
          questionEn: q.questionEn,
          options: q.options,
          correctIndex: q.correctIndex,
          position: idx,
        }))
      );
    }

    await db
      .update(users)
      .set({ credits: user.credits - 1 })
      .where(eq(users.id, user.id));

    return NextResponse.json({ documentId: doc.id });
  } catch (err) {
    console.error("processing_failed", err);
    await db.update(documents).set({ status: "error" }).where(eq(documents.id, doc.id));
    return NextResponse.json({ error: "processing_failed", documentId: doc.id }, { status: 500 });
  }
}
