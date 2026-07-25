"use client";

import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";
import { useState } from "react";

type Props = {
  user: { name: string; credits: number } | null;
};

export default function Header({ user }: Props) {
  const t = useTranslations();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    setLoggingOut(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-emerald-700">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-white">F</span>
          {t("brand.name")}
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/" className="hover:text-emerald-700">{t("nav.home")}</Link>
          <Link href="/pricing" className="hover:text-emerald-700">{t("nav.pricing")}</Link>
          {user && (
            <Link href="/dashboard" className="hover:text-emerald-700">{t("nav.dashboard")}</Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          {user ? (
            <div className="hidden items-center gap-3 sm:flex">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {user.credits} ⚡
              </span>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t("nav.logout")}
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t("nav.login")}
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {t("nav.register")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
