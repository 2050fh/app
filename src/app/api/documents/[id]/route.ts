import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { documents, glossaryTerms, quizQuestions } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/session";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  const docId = Number(id);
  if (!Number.isFinite(docId)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const rows = await db
    .select()
    .from(documents)
    .where(and(eq(documents.id, docId), eq(documents.userId, user.id)))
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

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  const docId = Number(id);
  if (!Number.isFinite(docId)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  await db.delete(documents).where(and(eq(documents.id, docId), eq(documents.userId, user.id)));

  return NextResponse.json({ ok: true });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  const docId = Number(id);
  if (!Number.isFinite(docId)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));

  const rows = await db
    .update(documents)
    .set({ isPublic: Boolean(body.isPublic) })
    .where(and(eq(documents.id, docId), eq(documents.userId, user.id)))
    .returning();

  if (rows.length === 0) return NextResponse.json({ error: "not_found" }, { status: 404 });

  return NextResponse.json({ document: rows[0] });
}
