import type { ReactNode } from "react";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "@/i18n/navigation";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) {
    redirect({ href: "/login", locale });
  }

  return <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</div>;
}
