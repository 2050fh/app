"use client";

import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";

type Doc = {
  id: number;
  title: string;
  moduleName: string | null;
  status: string;
  createdAt: string;
};

export default function DocumentsList({ documents }: { documents: Doc[] }) {
  const t = useTranslations();
  const router = useRouter();

  async function handleDelete(id: number) {
    await fetch(`/api/documents/${id}`, { method: "DELETE" });
    router.refresh();
  }

  if (documents.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        {t("dashboard.noDocuments")}
      </div>
    );
  }

  const statusStyles: Record<string, string> = {
    processing: "bg-amber-100 text-amber-700",
    done: "bg-emerald-100 text-emerald-700",
    error: "bg-red-100 text-red-700",
  };

  const statusLabel: Record<string, string> = {
    processing: t("dashboard.statusProcessing"),
    done: t("dashboard.statusDone"),
    error: t("dashboard.statusError"),
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => (
        <div key={doc.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[doc.status] || ""}`}>
                {statusLabel[doc.status] || doc.status}
              </span>
              <span className="text-xs text-slate-400">
                {new Date(doc.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h3 className="mb-1 font-bold text-slate-900">{doc.title}</h3>
            {doc.moduleName && <p className="text-sm text-slate-500">{doc.moduleName}</p>}
          </div>
          <div className="mt-4 flex gap-2">
            <Link
              href={`/dashboard/documents/${doc.id}`}
              className="flex-1 rounded-lg bg-emerald-600 py-2 text-center text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {t("dashboard.view")}
            </Link>
            <button
              onClick={() => handleDelete(doc.id)}
              className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              {t("dashboard.delete")}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
