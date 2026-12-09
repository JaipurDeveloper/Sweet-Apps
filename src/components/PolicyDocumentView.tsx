import React from "react";
import Link from "next/link";
import { COMPANY_INFO, type AppItem, type PolicyDocument } from "@/data/apps";
import { PlayStoreIcon, ShieldCheckIcon } from "./Icons";

interface PolicyDocumentViewProps {
  app: AppItem;
  title: string;
  policy: PolicyDocument;
  activeRoute: "private_policy" | "refund_policy" | "terms_and_conditions";
}

export function PolicyDocumentView({
  app,
  title,
  policy,
  activeRoute,
}: PolicyDocumentViewProps) {
  const tabs = [
    { label: "App Detail", href: `/${app.slug}`, active: false },
    {
      label: "Privacy Policy",
      href: `/${app.slug}/private_policy`,
      active: activeRoute === "private_policy",
    },
    {
      label: "Refund Policy",
      href: `/${app.slug}/refund_policy`,
      active: activeRoute === "refund_policy",
    },
    {
      label: "Terms & Conditions",
      href: `/${app.slug}/terms_and_conditions`,
      active: activeRoute === "terms_and_conditions",
    },
  ];

  return (
    <div className="bg-slate-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Play Store link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-indigo-600">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/${app.slug}`}
                  className="font-medium text-slate-700 hover:text-indigo-600"
                >
                  {app.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-slate-900">{title}</li>
            </ol>
          </nav>

          <a
            href={app.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
          >
            <PlayStoreIcon className="h-3.5 w-3.5" />
            Google Play Store
          </a>
        </div>

        {/* App Legal Sub-navigation */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                tab.active
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ShieldCheckIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {COMPANY_INFO.name} • {app.name}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {app.name} — {title}
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Effective Date: {policy.effectiveDate} • Package:{" "}
                <span className="font-mono">{app.packageId}</span>
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm leading-relaxed text-slate-700">
              {policy.summary}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {policy.sections.map((section) => (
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
            Published by <strong>{COMPANY_INFO.name}</strong>. For questions
            about this {title.toLowerCase()}, email{" "}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="font-medium text-indigo-600 hover:underline"
            >
              {COMPANY_INFO.email}
            </a>
            .
          </div>
        </article>
      </div>
    </div>
  );
}
