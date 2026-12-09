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
      canonical: `/${app.slug}`,
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${app.slug}`,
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
    url: `${SITE_URL}/${app.slug}`,
    downloadUrl: app.playStoreUrl,
    publisher: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      email: COMPANY_INFO.email,
      url: SITE_URL,
    },
  };

  const policyLinks = [
    {
      title: "Privacy Policy",
      description: `Read how ${app.name} collects, protects, and handles user data.`,
      href: `/${app.slug}/private_policy`,
      pathLabel: `/${app.slug}/private_policy`,
    },
    {
      title: "Refund Policy",
      description: `Review cancellation windows, rescheduling, and refund eligibility for ${app.name}.`,
      href: `/${app.slug}/refund_policy`,
      pathLabel: `/${app.slug}/refund_policy`,
    },
    {
      title: "Terms & Conditions",
      description: `Understand the terms governing use of ${app.name}.`,
      href: `/${app.slug}/terms_and_conditions`,
      pathLabel: `/${app.slug}/terms_and_conditions`,
    },
  ];

  return (
    <div className="bg-slate-50/50 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-indigo-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#apps" className="hover:text-indigo-600">
                Apps
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-slate-900">{app.name}</li>
          </ol>
        </nav>

        {/* Main App Detail Card */}
        <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
                  isEmerald
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-500 text-white"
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
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-amber-200 bg-amber-50 text-amber-700"
                    }`}
                  >
                    {app.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-700">
                    <AndroidIcon className="h-3.5 w-3.5" />
                    {app.platform} • v{app.version}
                  </span>
                </div>

                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                  {app.name}
                </h1>
                <p className="mt-1 text-base text-slate-600">{app.tagline}</p>
              </div>
            </div>

            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
            >
              <PlayStoreIcon className="h-4 w-4 text-emerald-400" />
              Get on Google Play
            </a>
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-700">
            {app.fullDescription}
          </p>

          {/* Highlights */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Highlights
            </h2>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {app.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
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
                  className="rounded-2xl border border-slate-200 bg-white p-5"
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
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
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
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:border-indigo-300 hover:bg-indigo-50/40"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70">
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
