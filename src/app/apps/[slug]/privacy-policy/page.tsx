import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPS_DATA, COMPANY_INFO, getAppBySlug } from "@/data/apps";
import { PolicyDocumentView } from "@/components/PolicyDocumentView";

export function generateStaticParams() {
  return APPS_DATA.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/apps/[slug]/privacy-policy">): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) {
    return { title: "Privacy Policy Not Found" };
  }
  return {
    title: `${app.name} Privacy Policy`,
    description: `Official privacy policy for ${app.name}, published by ${COMPANY_INFO.name}.`,
    alternates: {
      canonical: `/apps/${app.slug}/privacy-policy.html`,
    },
  };
}

export default async function AppPrivacyPolicyPage({
  params,
}: PageProps<"/apps/[slug]/privacy-policy">) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  return (
    <PolicyDocumentView
      app={app}
      title="Privacy Policy"
      policy={app.privacyPolicy}
      activeRoute="private_policy"
      backHref={`/apps/${app.slug}.html`}
    />
  );
}
