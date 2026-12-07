import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APPS_DATA, COMPANY_INFO, getAppBySlug } from "@/data/apps";
import { PlayStoreIcon, ShieldCheckIcon } from "@/components/Icons";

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
    <div className="bg-slate-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/apps/${app.slug}`}
            className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
          >
            ← Back to {app.name} Details
          </Link>
          <a
            href={app.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
          >
            <PlayStoreIcon className="h-3.5 w-3.5" />
            View on Google Play
          </a>
        </div>

        <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ShieldCheckIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {COMPANY_INFO.name} • Official App Policy
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {app.name} — Privacy Policy
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Effective Date: {app.privacyPolicy.effectiveDate} • Package:{" "}
                <span className="font-mono">{app.packageId}</span>
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm leading-relaxed text-slate-700">
              {app.privacyPolicy.summary}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {app.privacyPolicy.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-slate-900">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-slate-100 pt-6 text-sm text-slate-600">
            Published by <strong>{COMPANY_INFO.name}</strong>. For any privacy
            questions, email{" "}
            <a
              href={`mailto:${COMPANY_INFO.privacyEmail}`}
              className="font-medium text-indigo-600 hover:underline"
            >
              {COMPANY_INFO.privacyEmail}
            </a>
            .
          </div>
        </article>
      </div>
    </div>
  );
}
