import React from "react";
import Link from "next/link";
import { APPS_DATA, COMPANY_INFO } from "@/data/apps";
import { AppsShowcase } from "@/components/AppsShowcase";
import {
  AndroidIcon,
  ArrowRightIcon,
  CheckIcon,
  GlobeIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-white py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-200/40 via-sky-200/30 to-emerald-100/40 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                {COMPANY_INFO.name} • {COMPANY_INFO.tagline}
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Building Meaningful{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
                  Android Apps
                </span>{" "}
                &amp; Modern{" "}
                <span className="bg-gradient-to-r from-sky-600 to-emerald-500 bg-clip-text text-transparent">
                  Websites
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
                {COMPANY_INFO.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#apps"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700"
                >
                  Explore Our Apps
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  Our Capabilities
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <AndroidIcon className="h-4 w-4 text-indigo-600" />
                  <span>Google Play Store Published</span>
                </div>
                <div className="flex items-center gap-2">
                  <GlobeIcon className="h-4 w-4 text-sky-600" />
                  <span>Next.js &amp; Modern Web Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-4 w-4 text-emerald-600" />
                  <span>Privacy-First Products</span>
                </div>
              </div>
            </div>

            {/* Studio Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Sweet App Portfolio
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      Live Products &amp; Services
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Active Studio
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {APPS_DATA.map((app) => (
                    <Link
                      key={app.slug}
                      href={`/apps/${app.slug}`}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {app.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {app.shortDescription}
                        </p>
                      </div>
                      <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-indigo-600" />
                    </Link>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 text-center">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-medium text-slate-500">
                      Mobile Craft
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      Android Apps
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-medium text-slate-500">
                      Web Craft
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      Custom Websites
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              What Sweet App Creates
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Android Applications &amp; Website Solutions
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From specialized consumer and enterprise Android apps to fast,
              scalable websites, we turn practical ideas into polished digital
              products.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {COMPANY_INFO.services.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  {service.id === "android" ? (
                    <AndroidIcon className="h-6 w-6" />
                  ) : (
                    <GlobeIcon className="h-6 w-6" />
                  )}
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {service.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apps Showcase Section (Click for detail, Play Store URL, and Privacy Policy) */}
      <AppsShowcase />

      {/* Company Information Section */}
      <section id="company" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-8 shadow-sm lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-700">
                About {COMPANY_INFO.name}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                Engineering Software That People Can Trust
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                At <strong>{COMPANY_INFO.name}</strong>, we focus on clarity,
                dependability, and user respect. Whether building confidential
                teleconsultation tools like <strong>Speak Anything</strong> or
                interactive 3D solar visualization tools like{" "}
                <strong>MySolar Supervisor</strong>, every Android app and
                website we deliver is engineered for real-world usability and
                transparent privacy practices.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    Android &amp; Web
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Dedicated mobile and web product engineering.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    Compliance
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    Clear Policies
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Transparent privacy documentation for every app.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                    Support
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    Direct Contact
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Responsive support for clients and app users.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Company Contact Details
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Have a project idea for an Android app or website, or need app
                  support? Reach out to our team.
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Company Name
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {COMPANY_INFO.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-medium text-indigo-600 hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Working Hours
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      {COMPANY_INFO.hours}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
                >
                  Contact Sweet App
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
