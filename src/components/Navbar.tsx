"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "./Icons";

const NAV_LINKS = [
  { label: "Services", href: "/index.html#services" },
  { label: "Apps", href: "/index.html#apps" },
  { label: "About Company", href: "/index.html#company" },
  { label: "Contact", href: "/index.html#footer" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/index.html"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <BrandLogo className="h-9 w-9 shrink-0" />
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight leading-none">
              Sweet App
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-tight">
              Android &amp; Web Studio
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/index.html#apps"
            className="rounded-full bg-gradient-to-r from-indigo-600 to-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md"
          >
            Explore Apps
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/index.html#apps"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:opacity-95"
            >
              Explore Apps
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
