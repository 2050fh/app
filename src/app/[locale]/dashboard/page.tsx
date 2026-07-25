import { getTranslations } from "next-intl/server";
import { getCurrentUser } from "@/lib/session";
import { db } from "@/db";
import { documents } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Link } from "@/i18n/navigation";
import ReferralBox from "@/components/ReferralBox";
import DocumentsList from "@/components/DocumentsList";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const t = await getTranslations();
  const user = await getCurrentUser();

  if (!user) return null;

  const docs = await db
    .select()
    .from(documents)
    .where(eq(documents.userId, user.id))
    .orderBy(desc(documents.createdAt));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {t("dashboard.welcome")}, {user.name} 👋
          </h1>
          <p className="mt-1 text-slate-600">
            {t("dashboard.creditsLabel")}:{" "}
            <span className="font-bold text-emerald-700">{user.credits} ⚡</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/pricing"
            className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t("dashboard.buyCredits")}
          </Link>
          <Link
            href="/dashboard/new"
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {t("dashboard.uploadNew")}
          </Link>
        </div>
      </div>

      <ReferralBox referralCode={user.referralCode} />

      <div>
        <h2 className="mb-4 text-lg font-bold text-slate-900">{t("dashboard.myDocuments")}</h2>
        <DocumentsList
          documents={docs.map((d) => ({
            id: d.id,
            title: d.title,
            moduleName: d.moduleName,
            status: d.status,
            createdAt: d.createdAt.toISOString(),
          }))}
        />
      </div>
    </div>
  );
}
