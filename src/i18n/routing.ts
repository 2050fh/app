import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "fr", "en"],
  defaultLocale: "ar",
  localePrefix: "always",
});

export type AppLocale = (typeof routing.locales)[number];

export const localeMeta: Record<AppLocale, { dir: "rtl" | "ltr"; label: string; flag: string }> = {
  ar: { dir: "rtl", label: "العربية", flag: "🇩🇿" },
  fr: { dir: "ltr", label: "Français", flag: "🇫🇷" },
  en: { dir: "ltr", label: "English", flag: "🇬🇧" },
};
