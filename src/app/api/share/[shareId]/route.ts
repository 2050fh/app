import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { documents, glossaryTerms, quizQuestions } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ shareId: string }> }
) {
  const { shareId } = await params;

  const rows = await db
    .select()
    .from(documents)
    .where(and(eq(documents.shareId, shareId), eq(documents.isPublic, true)))
    .limit(1);

  const doc = rows[0];
  if (!doc) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const glossary = await db
    .select()
    .from(glossaryTerms)
    .where(eq(glossaryTerms.documentId, doc.id))
    .orderBy(glossaryTerms.position);

  const quiz = await db
    .select()
    .from(quizQuestions)
    .where(eq(quizQuestions.documentId, doc.id))
    .orderBy(quizQuestions.position);

  return NextResponse.json({ document: doc, glossary, quiz });
}
