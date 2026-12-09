import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APPS_DATA, COMPANY_INFO, SITE_URL, getAppBySlug } from "@/data/apps";
import {
  AndroidIcon,
  ArrowRightIcon,
  CheckIcon,
  HeartPulseIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  Sun3DIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return APPS_DATA.map((app) => ({ appSlug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[appSlug]">): Promise<Metadata> {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    return { title: "App Not Found" };
  }

  return {
    title: app.seo.title,
    description: app.seo.description,
    keywords: app.seo.keywords,
    alternates: {
      canonical: `/${app.slug}.html`,
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${app.slug}.html`,
      title: app.seo.title,
      description: app.seo.description,
      siteName: COMPANY_INFO.name,
    },
    twitter: {
      card: "summary_large_image",
      title: app.seo.title,
      description: app.seo.description,
    },
  };
}

export default async function AppDetailPage({
  params,
}: PageProps<"/[appSlug]">) {
  const { appSlug } = await params;
  const app = getAppBySlug(appSlug);

  if (!app) {
    notFound();
  }

  const isEmerald = app.accentColor === "emerald";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    operatingSystem: "ANDROID",
    applicationCategory: app.category,
    softwareVersion: app.version,
    description: app.fullDescription,
    url: `${SITE_URL}/${app.slug}.html`,
    downloadUrl: app.playStoreUrl,
    publisher: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      email: COMPANY_INFO.email,
      url: `${SITE_URL}/index.html`,
    },
  };

  const policyLinks = [
    {
      title: "Privacy Policy",
      description: `Read how ${app.name} protects your personal data, conversations, and safety.`,
      href: `/${app.slug}/private_policy.html`,
      pathLabel: `/${app.slug}/private_policy.html`,
    },
    {
      title: "Refund Policy",
      description: `Review disconnect windows, refund terms, and account rules for ${app.name}.`,
      href: `/${app.slug}/refund_policy.html`,
      pathLabel: `/${app.slug}/refund_policy.html`,
    },
    {
      title: "Terms & Conditions",
      description: `Understand the terms governing use of ${app.name}.`,
      href: `/${app.slug}/terms_and_conditions.html`,
      pathLabel: `/${app.slug}/terms_and_conditions.html`,
    },
  ];

  return (
    <div className="bg-slate-50 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dark Gradient App Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl ${
            isEmerald ? "bg-emerald-500/20" : "bg-amber-500/20"
          }`}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/index.html" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-500">
                /
              </li>
              <li>
                <Link href="/index.html#apps" className="hover:text-white">
                  Apps
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-500">
                /
              </li>
              <li className="font-semibold text-white">{app.name}</li>
            </ol>
          </nav>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${
                  isEmerald
                    ? "from-emerald-500 to-teal-600"
                    : "from-amber-500 to-orange-600"
                }`}
              >
                {app.slug === "speakanything" ? (
                  <HeartPulseIcon className="h-8 w-8" />
                ) : (
                  <Sun3DIcon className="h-8 w-8" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${
                      isEmerald
                        ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-200"
                        : "border-amber-400/30 bg-amber-500/20 text-amber-200"
                    }`}
                  >
                    {app.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 text-xs font-medium text-slate-200">
                    <AndroidIcon className="h-3.5 w-3.5" />
                    {app.platform} • v{app.version}
                  </span>
                </div>

                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {app.name}
                </h1>
                <p className="mt-1.5 text-base text-slate-300">{app.tagline}</p>
              </div>
            </div>

            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-colors hover:bg-indigo-50"
            >
              <PlayStoreIcon className="h-4 w-4 text-emerald-600" />
              Get on Google Play
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Main App Detail Card */}
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            About {app.name}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            {app.fullDescription}
          </p>

          {/* Highlights */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Highlights
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {app.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-700"
                >
                  <CheckIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isEmerald ? "text-emerald-600" : "text-amber-600"
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Detailed Features
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {app.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition-colors hover:border-indigo-200 hover:bg-white"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Separate Policy Pages Directory */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-sm">
              <ShieldCheckIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {app.name} Policies &amp; Legal Pages
              </h2>
              <p className="text-xs text-slate-500">
                Each policy opens on its own dedicated SEO URL for sharing and
                Google Play compliance.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {policyLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50/40 hover:shadow-md"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                  <span className="truncate font-mono text-[11px] text-slate-500">
                    {item.pathLabel}
                  </span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-indigo-600 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
