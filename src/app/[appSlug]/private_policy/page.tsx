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
}: PageProps<"/[appSlug]/private_policy">): Promise<Metadata> {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    return { title: "Privacy Policy Not Found" };
  }

  const title = `${app.name} Privacy Policy`;
  const description = `Official Privacy Policy for ${app.name} by ${COMPANY_INFO.name}. ${app.privacyPolicy.summary}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${app.slug}/private_policy.html`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${app.slug}/private_policy.html`,
      title,
      description,
      siteName: COMPANY_INFO.name,
    },
  };
}

export default async function AppPrivacyPolicyPage({
  params,
}: PageProps<"/[appSlug]/private_policy">) {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    notFound();
  }

  return (
    <PolicyDocumentView
      app={app}
      title="Privacy Policy"
      policy={app.privacyPolicy}
      activeRoute="private_policy"
    />
  );
}
