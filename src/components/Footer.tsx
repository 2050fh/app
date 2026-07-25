import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 font-semibold text-slate-700">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-emerald-600 text-xs text-white">F</span>
          {t("brand.name")}
        </div>
        <p>{t("footer.madeWith")}</p>
        <p>© {new Date().getFullYear()} {t("brand.name")} — {t("footer.rights")}</p>
      </div>
    </footer>
  );
}
