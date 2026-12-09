import React from "react";
import Link from "next/link";
import { APPS_DATA } from "@/data/apps";
import {
  AndroidIcon,
  ArrowRightIcon,
  CheckIcon,
  HeartPulseIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  Sun3DIcon,
} from "./Icons";

export function AppsShowcase() {
  return (
    <section
      id="apps"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
            <AndroidIcon className="h-3.5 w-3.5" />
            Our Android Applications
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Purpose-Built Apps by Sweet App
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select any application to open its dedicated page with full app
            details, Google Play link, and policy documentation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {APPS_DATA.map((app) => {
            const isEmerald = app.accentColor === "emerald";
            return (
              <article
                key={app.slug}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:bg-white hover:shadow-xl sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${
                    isEmerald
                      ? "from-emerald-500 to-teal-500"
                      : "from-amber-500 to-orange-500"
                  }`}
                />

                <div>
                  <Link href={`/${app.slug}.html`} className="block">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-200 group-hover:scale-105 ${
                          isEmerald
                            ? "from-emerald-500 to-teal-600"
                            : "from-amber-500 to-orange-600"
                        }`}
                      >
                        {app.slug === "speakanything" ? (
                          <HeartPulseIcon className="h-7 w-7" />
                        ) : (
                          <Sun3DIcon className="h-7 w-7" />
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                          isEmerald
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-amber-200 bg-amber-50 text-amber-700"
                        }`}
                      >
                        {app.category}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
                      {app.name}
                    </h3>

                    <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                      {app.shortDescription}
                    </p>
                  </Link>

                  <ul className="mt-5 space-y-2">
                    {app.highlights.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm"
                      >
                        <CheckIcon
                          className={`h-4 w-4 shrink-0 ${
                            isEmerald ? "text-emerald-600" : "text-amber-600"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-slate-200/80 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                      <a
                        href={app.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-indigo-600 hover:underline"
                      >
                        <PlayStoreIcon className="h-3.5 w-3.5 text-emerald-600" />
                        Google Play
                      </a>
                      <span aria-hidden="true">•</span>
                      <Link
                        href={`/${app.slug}/private_policy.html`}
                        className="inline-flex items-center gap-1 hover:text-indigo-600 hover:underline"
                      >
                        <ShieldCheckIcon className="h-3.5 w-3.5 text-indigo-500" />
                        Privacy Policy
                      </Link>
                      <span aria-hidden="true">•</span>
                      <Link
                        href={`/${app.slug}/refund_policy.html`}
                        className="hover:text-indigo-600 hover:underline"
                      >
                        Refund Policy
                      </Link>
                    </div>

                    <Link
                      href={`/${app.slug}.html`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors group-hover:bg-indigo-600"
                    >
                      View App Detail
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
