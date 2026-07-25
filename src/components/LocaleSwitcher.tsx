"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { routing, localeMeta, type AppLocale } from "@/i18n/routing";
import { useTransition } from "react";

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const currentLocale = params.locale as AppLocale;
  const [isPending, startTransition] = useTransition();

  function onSelect(nextLocale: AppLocale) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1">
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          disabled={isPending}
          onClick={() => onSelect(locale)}
          className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
            currentLocale === locale
              ? "bg-white text-emerald-700 shadow"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {localeMeta[locale].flag} {localeMeta[locale].label}
        </button>
      ))}
    </div>
  );
}
