import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  generateReferralCode,
  hashPassword,
  signSession,
  SESSION_COOKIE,
} from "@/lib/auth";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  locale: z.string().min(2).max(5).optional(),
  referralCode: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const { name, email, password, locale, referralCode } = parsed.data;
  const normalizedEmail = email.toLowerCase().trim();

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, normalizedEmail))
    .limit(1);

  if (existing.length > 0) {
    return NextResponse.json({ error: "email_taken" }, { status: 409 });
  }

  let referredBy: number | null = null;
  if (referralCode) {
    const referrer = await db
      .select()
      .from(users)
      .where(eq(users.referralCode, referralCode.trim().toUpperCase()))
      .limit(1);
    if (referrer[0]) {
      referredBy = referrer[0].id;
    }
  }

  const passwordHash = await hashPassword(password);
  let newReferralCode = generateReferralCode();
  // Ensure uniqueness (very low collision chance, but keep it safe)
  for (let i = 0; i < 5; i++) {
    const clash = await db
      .select()
      .from(users)
      .where(eq(users.referralCode, newReferralCode))
      .limit(1);
    if (clash.length === 0) break;
    newReferralCode = generateReferralCode();
  }

  const initialCredits = referredBy ? 4 : 3;

  const inserted = await db
    .insert(users)
    .values({
      name,
      email: normalizedEmail,
      passwordHash,
      locale: locale || "ar",
      referralCode: newReferralCode,
      referredBy,
      credits: initialCredits,
    })
    .returning();

  const user = inserted[0];

  if (referredBy) {
    const referrerRow = await db.select().from(users).where(eq(users.id, referredBy)).limit(1);
    if (referrerRow[0]) {
      await db
        .update(users)
        .set({ credits: referrerRow[0].credits + 1 })
        .where(eq(users.id, referredBy));
    }
  }

  const token = await signSession({
    userId: user.id,
    email: user.email,
    name: user.name,
  });

  const res = NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, credits: user.credits, referralCode: user.referralCode },
  });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
