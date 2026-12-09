"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { AppItem } from "@/data/apps";
import {
  AndroidIcon,
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  HeartPulseIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  Sun3DIcon,
} from "./Icons";

interface AppDetailModalProps {
  app: AppItem | null;
  onClose: () => void;
}

export function AppDetailModal({ app, onClose }: AppDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"details" | "policy">("details");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const isEmerald = app.accentColor === "emerald";
  const badgeClasses = isEmerald
    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : "bg-amber-50 text-amber-700 border-amber-200";
  const iconWrapClasses = isEmerald
    ? "bg-emerald-600 text-white"
    : "bg-amber-500 text-white";

  async function handleCopyUrl() {
    if (!app) return;
    try {
      await navigator.clipboard.writeText(app.playStoreUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-5">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm ${iconWrapClasses}`}
            >
              {app.slug === "speakanything" ? (
                <HeartPulseIcon className="h-6 w-6" />
              ) : (
                <Sun3DIcon className="h-6 w-6" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClasses}`}
                >
                  {app.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  <AndroidIcon className="h-3.5 w-3.5" />
                  {app.platform} • v{app.version}
                </span>
              </div>
              <h3
                id="app-modal-title"
                className="mt-1.5 text-xl font-bold text-slate-900 sm:text-2xl"
              >
                {app.name}
              </h3>
              <p className="text-sm text-slate-600">{app.tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
            aria-label="Close app details"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-white px-6">
          <button
            type="button"
            onClick={() => setActiveTab("details")}
            className={`border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === "details"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            App Details &amp; Play Store URL
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("policy")}
            className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === "policy"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <ShieldCheckIcon className="h-4 w-4" />
            Privacy Policy
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-6 py-6">
          {activeTab === "details" ? (
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  About {app.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {app.fullDescription}
                </p>
              </div>

              {/* Google Play Store URL Card */}
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                      Google Play Store URL
                    </p>
                    <p className="mt-1 break-all font-mono text-xs text-slate-800 sm:text-sm">
                      {app.playStoreUrl}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Package ID: <span className="font-mono">{app.packageId}</span>
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3.5 w-3.5" />
                          Copy URL
                        </>
                      )}
                    </button>
                    <a
                      href={app.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      <PlayStoreIcon className="h-3.5 w-3.5 text-emerald-400" />
                      Open Play Store
                    </a>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Key Features
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {app.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <h5 className="text-sm font-semibold text-slate-900">
                        {feature.title}
                      </h5>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Policy Preview */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Privacy &amp; Policy Details
                    </p>
                    <p className="text-xs text-slate-600">
                      {app.privacyPolicy.summary}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("policy")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  Read Full Policy
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-slate-900">
                    {app.name} — Privacy Policy
                  </h4>
                  <span className="text-xs font-medium text-slate-500">
                    Effective: {app.privacyPolicy.effectiveDate}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {app.privacyPolicy.summary}
                </p>
              </div>

              <div className="space-y-4">
                {app.privacyPolicy.sections.map((section) => (
                  <div key={section.heading} className="space-y-1.5">
                    <h5 className="text-sm font-bold text-slate-900">
                      {section.heading}
                    </h5>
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
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link
              href={`/apps/${app.slug}.html`}
              className="text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Open Full App Page →
            </Link>
            <Link
              href={`/apps/${app.slug}/privacy-policy.html`}
              className="text-slate-600 hover:text-slate-900 hover:underline"
            >
              Standalone Privacy Policy URL →
            </Link>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
