"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

export default function ReferralBox({ referralCode }: { referralCode: string }) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <div>
        <h3 className="font-bold text-emerald-800">{t("dashboard.referralTitle")}</h3>
        <p className="mt-1 text-sm text-emerald-700">{t("dashboard.referralBody")}</p>
      </div>
      <div className="flex items-center gap-2">
        <code className="rounded-lg bg-white px-4 py-2 font-mono text-sm font-bold text-emerald-800 shadow-sm">
          {referralCode}
        </code>
        <button
          onClick={handleCopy}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          {copied ? "✓" : t("dashboard.referralCopy")}
        </button>
      </div>
    </div>
  );
}
