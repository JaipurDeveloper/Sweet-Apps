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
    alternates: {
      canonical: `/apps/${app.slug}.html`,
    },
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
    <div className="bg-slate-50 pb-16">
      {/* Dark Gradient Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl ${
            isEmerald ? "bg-emerald-500/20" : "bg-amber-500/20"
          }`}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/index.html#apps"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            ← Back to Sweet App Portfolio
          </Link>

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
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-base leading-relaxed text-slate-700">
            {app.fullDescription}
          </p>

          {/* Play Store URL Box */}
          <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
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
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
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

        {/* Policy Link Card */}
        <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-600 p-8 text-white shadow-lg sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  {app.name} Privacy &amp; Policy Center
                </h2>
                <p className="mt-1 text-sm text-indigo-100">
                  Last Updated: {app.privacyPolicy.effectiveDate} •{" "}
                  {app.privacyPolicy.summary}
                </p>
              </div>
            </div>

            <Link
              href={`/apps/${app.slug}/privacy-policy.html`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-md transition-colors hover:bg-indigo-50"
            >
              Read Full Policy
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
