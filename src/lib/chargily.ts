import crypto from "crypto";

const CHARGILY_BASE_URL =
  process.env.CHARGILY_MODE === "live"
    ? "https://pay.chargily.net/api/v2"
    : "https://pay.chargily.net/test/api/v2";

export type ChargilyCheckoutParams = {
  amount: number;
  currency?: string;
  successUrl: string;
  failureUrl: string;
  webhookUrl: string;
  description: string;
  locale?: "ar" | "fr" | "en";
  metadata?: Record<string, string | number>;
};

export function isChargilyConfigured() {
  return Boolean(process.env.CHARGILY_API_KEY);
}

export async function createChargilyCheckout(params: ChargilyCheckoutParams) {
  const apiKey = process.env.CHARGILY_API_KEY;
  if (!apiKey) {
    throw new Error("CHARGILY_API_KEY is not configured");
  }

  const res = await fetch(`${CHARGILY_BASE_URL}/checkouts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: params.amount,
      currency: params.currency || "dzd",
      success_url: params.successUrl,
      failure_url: params.failureUrl,
      webhook_endpoint: params.webhookUrl,
      description: params.description,
      locale: params.locale || "fr",
      metadata: params.metadata || {},
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Chargily checkout creation failed: ${res.status} ${text}`);
  }

  return (await res.json()) as {
    id: string;
    checkout_url: string;
    status: string;
    amount: number;
  };
}

export function verifyChargilySignature(rawBody: string, signatureHeader: string | null) {
  const secret = process.env.CHARGILY_API_SECRET;
  if (!secret || !signatureHeader) return false;

  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  try {
    const a = Buffer.from(expected, "hex");
    const b = Buffer.from(signatureHeader, "hex");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export const CREDIT_PACKS = [
  { id: "pack1", credits: 15, amount: 300 },
  { id: "pack2", credits: 40, amount: 700 },
  { id: "pack3", credits: 100, amount: 1500 },
] as const;

export type CreditPackId = (typeof CREDIT_PACKS)[number]["id"];
