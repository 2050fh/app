import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function HomePage() {
  const t = await getTranslations();

  const pains = [
    { title: t("home.pain1Title"), body: t("home.pain1Body"), icon: "🧠" },
    { title: t("home.pain2Title"), body: t("home.pain2Body"), icon: "📄" },
    { title: t("home.pain3Title"), body: t("home.pain3Body"), icon: "⏳" },
  ];

  const steps = [
    { title: t("home.how1Title"), body: t("home.how1Body"), icon: "📤" },
    { title: t("home.how2Title"), body: t("home.how2Body"), icon: "⚙️" },
    { title: t("home.how3Title"), body: t("home.how3Body"), icon: "✅" },
  ];

  const features = [
    t("home.feature1"),
    t("home.feature2"),
    t("home.feature3"),
    t("home.feature4"),
    t("home.feature5"),
    t("home.feature6"),
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center gap-6">
            <span className="w-fit rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
              {t("home.heroBadge")}
            </span>
            <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              {t("home.heroTitle")}
            </h1>
            <p className="text-lg text-slate-600">{t("home.heroSubtitle")}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-full bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
              >
                {t("home.ctaPrimary")}
              </Link>
              <a
                href="#how"
                className="rounded-full border border-slate-300 px-6 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t("home.ctaSecondary")}
              </a>
            </div>
            <p className="text-sm text-slate-500">{t("home.trustLine")}</p>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl shadow-emerald-100">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <span>📚</span> Anatomie — Chapitre 3
              </div>
              <div className="space-y-3">
                <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                  <span className="font-semibold text-slate-800">FR</span> — Système circulatoire
                </div>
                <div dir="rtl" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
                  <span className="font-semibold">AR</span> — الجهاز الدوراني
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                  <span className="font-semibold text-slate-800">EN</span> — Circulatory system
                </div>
              </div>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-emerald-500" />
              </div>
              <p className="mt-2 text-xs text-slate-400">OCR + AI + i18n engine</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-10 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          {t("home.painTitle")}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {pains.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 text-3xl">{p.icon}</div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">{p.title}</h3>
              <p className="text-slate-600">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-10 text-center text-2xl font-bold sm:text-3xl">{t("home.howTitle")}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="rounded-2xl bg-white/5 p-6">
                <div className="mb-3 text-3xl">{s.icon}</div>
                <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
                <p className="text-slate-300">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-10 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          {t("home.featuresTitle")}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="mt-0.5 text-emerald-600">✔</span>
              <p className="text-slate-700">{f}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl bg-emerald-600 px-8 py-12 text-center text-white shadow-xl">
          <h2 className="mb-3 text-2xl font-bold sm:text-3xl">{t("home.finalCtaTitle")}</h2>
          <p className="mb-6 text-emerald-50">{t("home.finalCtaBody")}</p>
          <Link
            href="/register"
            className="inline-block rounded-full bg-white px-8 py-3 text-base font-bold text-emerald-700 shadow-lg hover:bg-emerald-50"
          >
            {t("home.finalCtaButton")}
          </Link>
        </div>
      </section>
    </div>
  );
}
