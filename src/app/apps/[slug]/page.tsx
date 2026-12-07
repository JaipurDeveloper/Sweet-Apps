import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APPS_DATA, getAppBySlug } from "@/data/apps";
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
  return APPS_DATA.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) {
    return { title: "App Not Found" };
  }
  return {
    title: app.name,
    description: `${app.shortDescription} Developed by Sweet App.`,
  };
}

export default async function AppDetailPage({
  params,
}: PageProps<"/apps/[slug]">) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const isEmerald = app.accentColor === "emerald";

  return (
    <div className="bg-slate-50/50 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#apps"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
        >
          ← Back to Sweet App Portfolio
        </Link>

        {/* Header Card */}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-sm ${
                  isEmerald
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-500 text-white"
                }`}
              >
                {app.slug === "speak-anything" ? (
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

          {/* Play Store URL Box */}
          <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Google Play Store URL
            </p>
            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block break-all font-mono text-sm text-indigo-900 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-700"
            >
              {app.playStoreUrl}
            </a>
            <p className="mt-1.5 text-xs text-slate-600">
              Package ID: <span className="font-mono">{app.packageId}</span> •
              Developer: Sweet App
            </p>
          </div>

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
        </div>

        {/* Embedded Privacy Policy Section */}
        <section
          id="privacy-policy"
          className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheckIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {app.name} Privacy Policy
                </h2>
                <p className="text-xs text-slate-500">
                  Effective Date: {app.privacyPolicy.effectiveDate}
                </p>
              </div>
            </div>

            <Link
              href={`/apps/${app.slug}/privacy-policy`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600"
            >
              Standalone Policy Page
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            {app.privacyPolicy.summary}
          </p>

          <div className="mt-6 space-y-5">
            {app.privacyPolicy.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  {section.heading}
                </h3>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
