import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { payments } from "@/db/schema";
import { getCurrentUser } from "@/lib/session";
import { CREDIT_PACKS, createChargilyCheckout, isChargilyConfigured } from "@/lib/chargily";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const packId = body.packId as string;
  const locale = (body.locale as string) || "fr";

  const pack = CREDIT_PACKS.find((p) => p.id === packId);
  if (!pack) return NextResponse.json({ error: "invalid_pack" }, { status: 400 });

  if (!isChargilyConfigured()) {
    return NextResponse.json({ error: "gateway_not_configured" }, { status: 503 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin;

  const [payment] = await db
    .insert(payments)
    .values({
      userId: user.id,
      provider: "chargily",
      amount: pack.amount,
      currency: "dzd",
      credits: pack.credits,
      status: "pending",
    })
    .returning();

  try {
    const checkout = await createChargilyCheckout({
      amount: pack.amount,
      currency: "dzd",
      successUrl: `${appUrl}/${locale}/dashboard?payment=success`,
      failureUrl: `${appUrl}/${locale}/pricing?payment=failed`,
      webhookUrl: `${appUrl}/api/payments/webhook`,
      description: `Fahemni - ${pack.credits} crédits`,
      locale: locale as "ar" | "fr" | "en",
      metadata: { paymentId: payment.id, userId: user.id, credits: pack.credits },
    });

    await db
      .update(payments)
      .set({ checkoutId: checkout.id })
      .where(eq(payments.id, payment.id));

    return NextResponse.json({ checkoutUrl: checkout.checkout_url });
  } catch (err) {
    console.error("chargily_checkout_failed", err);
    return NextResponse.json({ error: "checkout_failed" }, { status: 502 });
  }
}
