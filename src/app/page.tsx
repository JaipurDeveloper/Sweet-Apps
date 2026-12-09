import React from "react";
import Link from "next/link";
import { COMPANY_INFO, SHOWCASE_APPS } from "@/data/apps";
import { AppsShowcase } from "@/components/AppsShowcase";
import {
  AndroidIcon,
  ArrowRightIcon,
  CarIcon,
  CheckIcon,
  DroneIcon,
  GlobeIcon,
  HeartPulseIcon,
  MailIcon,
  MapPinShieldIcon,
  ShieldCheckIcon,
  SmsBlastIcon,
  SparklesIcon,
  Sun3DIcon,
} from "@/components/Icons";

function getMiniIcon(id: string) {
  switch (id) {
    case "my-gaddy":
      return <CarIcon className="h-4 w-4 text-white" />;
    case "flysim-drone":
      return <DroneIcon className="h-4 w-4 text-white" />;
    case "solar-planner":
      return <Sun3DIcon className="h-4 w-4 text-white" />;
    case "speak-anything":
      return <HeartPulseIcon className="h-4 w-4 text-white" />;
    case "sms-blast":
      return <SmsBlastIcon className="h-4 w-4 text-white" />;
    default:
      return <MapPinShieldIcon className="h-4 w-4 text-white" />;
  }
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-4 py-1.5 text-xs font-semibold text-indigo-200">
                <SparklesIcon className="h-3.5 w-3.5 text-emerald-400" />
                <span>
                  {COMPANY_INFO.name} • {COMPANY_INFO.tagline}
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
                Building Meaningful{" "}
                <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                  Android Apps
                </span>{" "}
                &amp; Modern Websites
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
                {COMPANY_INFO.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#apps"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 transition-all hover:opacity-95"
                >
                  Explore Our Showcase
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Our Capabilities
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <AndroidIcon className="h-4 w-4 text-emerald-400" />
                  <span>Custom Android Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <GlobeIcon className="h-4 w-4 text-sky-400" />
                  <span>Next.js &amp; Modern Web Systems</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="h-4 w-4 text-indigo-300" />
                  <span>Maps, 3D, Drones &amp; Real-Time Comms</span>
                </div>
              </div>
            </div>

            {/* Studio Domain Highlights Card (No app detail links on homepage) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                      What We Build
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-white">
                      Multi-Domain App Showcase
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                    6+ Domains
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SHOWCASE_APPS.map((item) => (
                    <a
                      key={item.id}
                      href="#apps"
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3 transition-colors hover:border-indigo-400/50 hover:bg-slate-900/80"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accentGradient}`}
                      >
                        {getMiniIcon(item.id)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-white">
                          {item.name}
                        </p>
                        <p className="truncate text-[11px] text-slate-300">
                          {item.category}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 text-center">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-xs font-medium text-slate-300">
                      Mobile Craft
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      Android Apps
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-xs font-medium text-slate-300">
                      Web Craft
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">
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
      <section id="services" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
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
            {COMPANY_INFO.services.map((service) => {
              const isAndroid = service.id === "android";
              return (
                <div
                  key={service.id}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${
                      isAndroid
                        ? "from-indigo-500 to-blue-600"
                        : "from-emerald-500 to-teal-600"
                    }`}
                  >
                    {isAndroid ? (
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
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Apps Showcase Section (Different types of apps created) */}
      <AppsShowcase />

      {/* Company Information Section */}
      <section id="company" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                About {COMPANY_INFO.name}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                Engineering Software That People Can Trust
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                At <strong>{COMPANY_INFO.name}</strong>, we build dependable
                mobile and web products across diverse industries—from city cab
                services, autonomous drone waypoint &amp; AI farm imaging, and 3D
                solar shadow planners to real-time audio/video consultation,
                single-click bulk SMS platforms, e-commerce, Google Maps, and
                location safety systems.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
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
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    Domains
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    3D, Maps &amp; Comms
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Mobility, drones, solar, messaging, and e-commerce.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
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

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Company Contact Details
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Have a project idea for an Android app or website? Reach out
                  to our engineering team.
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

              <div className="mt-6 border-t border-slate-200 pt-5">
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

          {/* Vibrant Bottom CTA Banner */}
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-600 p-8 text-center text-white shadow-xl sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Have Questions About Our Apps or Services?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
              Whether you&apos;re looking for custom Android development, drone
              algorithms, 3D modeling tools, or a modern website, we&apos;re
              here to help.
            </p>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-indigo-700 shadow-lg transition-colors hover:bg-indigo-50"
            >
              <MailIcon className="h-4 w-4" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
