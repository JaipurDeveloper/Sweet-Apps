"use client";

import React, { useState } from "react";
import { APPS_DATA, type AppItem } from "@/data/apps";
import { AppDetailModal } from "./AppDetailModal";
import {
  AndroidIcon,
  ArrowRightIcon,
  HeartPulseIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  Sun3DIcon,
} from "./Icons";

export function AppsShowcase() {
  const [selectedApp, setSelectedApp] = useState<AppItem | null>(null);

  return (
    <section
      id="apps"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50/70 py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <AndroidIcon className="h-3.5 w-3.5" />
            Our Android Applications
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Purpose-Built Apps by Sweet App
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Click any application below to view full app details, Google Play
            Store URL, and complete privacy policy documentation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {APPS_DATA.map((app) => {
            const isEmerald = app.accentColor === "emerald";
            return (
              <article
                key={app.slug}
                onClick={() => setSelectedApp(app)}
                className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${
                        isEmerald
                          ? "bg-emerald-600 text-white"
                          : "bg-amber-500 text-white"
                      }`}
                    >
                      {app.slug === "speak-anything" ? (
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

                  <h3 className="mt-6 text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {app.name}
                  </h3>

                  {/* Small app summary shown before click */}
                  <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                    {app.shortDescription}
                  </p>
                </div>

                {/* Click prompt showing what reveals after click */}
                <div className="mt-8 border-t border-slate-100 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <PlayStoreIcon className="h-3.5 w-3.5 text-slate-400" />
                        Play Store URL
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheckIcon className="h-3.5 w-3.5 text-slate-400" />
                        Privacy Policy
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedApp(app);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-indigo-600"
                    >
                      View App Detail
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedApp && (
        <AppDetailModal
          key={selectedApp.slug}
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
        />
      )}
    </section>
  );
}
