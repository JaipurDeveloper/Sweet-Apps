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
}: PageProps<"/[appSlug]/terms_and_conditions">): Promise<Metadata> {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    return { title: "Terms & Conditions Not Found" };
  }

  const title = `${app.name} Terms & Conditions`;
  const description = `Terms and Conditions for ${app.name} by ${COMPANY_INFO.name}. ${app.termsPolicy.summary}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${app.slug}/terms_and_conditions.html`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${app.slug}/terms_and_conditions.html`,
      title,
      description,
      siteName: COMPANY_INFO.name,
    },
  };
}

export default async function AppTermsPage({
  params,
}: PageProps<"/[appSlug]/terms_and_conditions">) {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    notFound();
  }

  return (
    <PolicyDocumentView
      app={app}
      title="Terms & Conditions"
      policy={app.termsPolicy}
      activeRoute="terms_and_conditions"
    />
  );
}
