import React from "react";
import { SHOWCASE_APPS, type ShowcaseAppItem } from "@/data/apps";
import {
  ActivityFitnessIcon,
  AndroidIcon,
  BookOpenIcon,
  CarIcon,
  CheckIcon,
  DroneIcon,
  HeartPulseIcon,
  LayersGeoIcon,
  MapPinShieldIcon,
  ReceiptPosIcon,
  SmsBlastIcon,
  Sun3DIcon,
  UsersSocialIcon,
  WalletExpenseIcon,
} from "./Icons";

export function ShowcaseIcon({
  id,
  className = "h-7 w-7",
}: {
  id: ShowcaseAppItem["id"];
  className?: string;
}) {
  switch (id) {
    case "my-gaddy":
      return <CarIcon className={className} />;
    case "flysim-drone":
      return <DroneIcon className={className} />;
    case "solar-planner":
      return <Sun3DIcon className={className} />;
    case "speak-anything":
      return <HeartPulseIcon className={className} />;
    case "sms-blast":
      return <SmsBlastIcon className={className} />;
    case "social-media":
      return <UsersSocialIcon className={className} />;
    case "mining-marking":
      return <LayersGeoIcon className={className} />;
    case "story-book":
      return <BookOpenIcon className={className} />;
    case "daily-expenses":
      return <WalletExpenseIcon className={className} />;
    case "inventory-billing":
      return <ReceiptPosIcon className={className} />;
    case "fitness-habit":
      return <ActivityFitnessIcon className={className} />;
    case "more-apps":
      return <MapPinShieldIcon className={className} />;
  }
}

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
            Portfolio Showcase
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Different Types of Apps We Created
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From city cab booking, drone flight algorithms, and 3D solar
            modeling to social media, mining marking, story books, daily expense
            tracking, POS billing, fitness, bulk SMS, and safety tools.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_APPS.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/60 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:bg-white hover:shadow-xl"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accentGradient}`}
              />

              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accentGradient} text-white shadow-md transition-transform duration-200 group-hover:scale-105`}
                  >
                    <ShowcaseIcon id={item.id} className="h-7 w-7" />
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${item.badgeClasses}`}
                  >
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs font-semibold text-indigo-600">
                  {item.tagline}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-slate-200/80 pt-5">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-xs font-medium text-slate-700"
                  >
                    <CheckIcon
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${item.checkColor}`}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
