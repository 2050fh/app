import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { payments, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifyChargilySignature } from "@/lib/chargily";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("signature");

  // If a webhook secret is configured, enforce signature verification.
  if (process.env.CHARGILY_API_SECRET) {
    const valid = verifyChargilySignature(rawBody, signature);
    if (!valid) {
      return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
    }
  }

  let event: { type?: string; data?: { id?: string; status?: string; metadata?: Record<string, unknown> } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const checkoutId = event.data?.id;
  if (!checkoutId) {
    return NextResponse.json({ ok: true });
  }

  const rows = await db.select().from(payments).where(eq(payments.checkoutId, checkoutId)).limit(1);
  const payment = rows[0];
  if (!payment) {
    return NextResponse.json({ ok: true });
  }

  if (event.type === "checkout.paid" && payment.status !== "paid") {
    await db.update(payments).set({ status: "paid" }).where(eq(payments.id, payment.id));

    const userRows = await db.select().from(users).where(eq(users.id, payment.userId)).limit(1);
    const user = userRows[0];
    if (user) {
      await db
        .update(users)
        .set({ credits: user.credits + payment.credits })
        .where(eq(users.id, user.id));
    }
  } else if (event.type === "checkout.failed") {
    await db.update(payments).set({ status: "failed" }).where(eq(payments.id, payment.id));
  }

  return NextResponse.json({ ok: true });
}
