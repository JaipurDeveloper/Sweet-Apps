import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPS_DATA, COMPANY_INFO, SITE_URL, getAppBySlug } from "@/data/apps";
import { PolicyDocumentView } from "@/components/PolicyDocumentView";

export function generateStaticParams() {
  return APPS_DATA.map((app) => ({ appSlug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[appSlug]/refund_policy">): Promise<Metadata> {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    return { title: "Refund Policy Not Found" };
  }

  const title = `${app.name} Refund Policy`;
  const description = `Official Refund Policy for ${app.name} by ${COMPANY_INFO.name}. ${app.refundPolicy.summary}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${app.slug}/refund_policy.html`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${app.slug}/refund_policy.html`,
      title,
      description,
      siteName: COMPANY_INFO.name,
    },
  };
}

export default async function AppRefundPolicyPage({
  params,
}: PageProps<"/[appSlug]/refund_policy">) {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    notFound();
  }

  return (
    <PolicyDocumentView
      app={app}
      title="Refund Policy"
      policy={app.refundPolicy}
      activeRoute="refund_policy"
    />
  );
}
