import React from "react";
import Link from "next/link";
import { COMPANY_INFO, SHOWCASE_APPS } from "@/data/apps";
import { BrandLogo } from "./Icons";

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-slate-800 bg-slate-900 text-slate-300"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link href="/index.html" className="inline-flex items-center gap-2.5">
              <BrandLogo className="h-9 w-9" />
              <div>
                <p className="text-base font-bold leading-none text-white">
                  {COMPANY_INFO.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              We build reliable Android applications and fast, modern websites
              designed around real-world workflows, clarity, and user privacy.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              What We Build
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/index.html#services"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Android App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/index.html#services"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Website Design &amp; Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/index.html#company"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  About Sweet App
                </Link>
              </li>
            </ul>
          </div>

          {/* Showcase Solutions (No app detail links on homepage) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Solutions Showcase
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              {SHOWCASE_APPS.map((item) => (
                <li key={item.id}>
                  <Link
                    href="/index.html#apps"
                    className="block truncate text-slate-400 transition-colors hover:text-indigo-400"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Contact Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Company Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <span className="block text-xs text-slate-500">Email</span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-200 hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-500">
                  Working Hours
                </span>
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 {COMPANY_INFO.name}. All rights reserved.</p>
          <p>{COMPANY_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
