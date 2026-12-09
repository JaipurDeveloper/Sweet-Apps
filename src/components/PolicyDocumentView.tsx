import React from "react";
import Link from "next/link";
import { COMPANY_INFO, type AppItem, type PolicyDocument, type PolicySection } from "@/data/apps";
import {
  AlertTriangleIcon,
  ChatBubbleIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CreditCardIcon,
  DocumentTextIcon,
  InfoCircleIcon,
  LockIcon,
  MailIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
} from "./Icons";

interface PolicyDocumentViewProps {
  app: AppItem;
  title: string;
  policy: PolicyDocument;
  activeRoute: "private_policy" | "refund_policy" | "terms_and_conditions";
  backHref?: string;
}

type SectionTheme = {
  gradient: string;
  icon: React.ReactNode;
};

function getSectionTheme(heading: string): SectionTheme {
  const lower = heading.toLowerCase();
  if (lower.includes("defaulter")) {
    return {
      gradient: "from-red-500 to-rose-600",
      icon: <AlertTriangleIcon className="h-6 w-6 text-white" />,
    };
  }
  if (lower.includes("data protection") || lower.includes("safety") || lower.includes("warning")) {
    return {
      gradient: "from-amber-500 to-orange-600",
      icon: <AlertTriangleIcon className="h-6 w-6 text-white" />,
    };
  }
  if (lower.includes("conversation")) {
    return {
      gradient: "from-blue-500 to-cyan-600",
      icon: <ChatBubbleIcon className="h-6 w-6 text-white" />,
    };
  }
  if (lower.includes("refund")) {
    return {
      gradient: "from-emerald-500 to-green-600",
      icon: <CreditCardIcon className="h-6 w-6 text-white" />,
    };
  }
  if (lower.includes("terms") || lower.includes("license") || lower.includes("acceptance")) {
    return {
      gradient: "from-purple-500 to-violet-600",
      icon: <DocumentTextIcon className="h-6 w-6 text-white" />,
    };
  }
  if (lower.includes("question") || lower.includes("contact") || lower.includes("support")) {
    return {
      gradient: "from-indigo-500 to-emerald-500",
      icon: <MailIcon className="h-6 w-6 text-white" />,
    };
  }
  if (lower.includes("privacy") || lower.includes("save") || lower.includes("collect")) {
    return {
      gradient: "from-indigo-500 to-indigo-600",
      icon: <LockIcon className="h-6 w-6 text-white" />,
    };
  }
  return {
    gradient: "from-indigo-500 to-blue-600",
    icon: <ShieldCheckIcon className="h-6 w-6 text-white" />,
  };
}

type BodyBlock =
  | { type: "bullets"; title?: string; items: string[] }
  | { type: "paragraph"; text: string };

function groupSectionBody(body: string[]): BodyBlock[] {
  const blocks: BodyBlock[] = [];
  let i = 0;

  while (i < body.length) {
    const line = body[i];
    const next = body[i + 1];

    if (line.endsWith(":") && next && next.startsWith("•")) {
      const items: string[] = [];
      let j = i + 1;
      while (j < body.length && body[j].startsWith("•")) {
        items.push(body[j].replace(/^•\s*/, ""));
        j++;
      }
      blocks.push({ type: "bullets", title: line.slice(0, -1), items });
      i = j;
      continue;
    }

    if (line.startsWith("•")) {
      const items: string[] = [];
      let j = i;
      while (j < body.length && body[j].startsWith("•")) {
        items.push(body[j].replace(/^•\s*/, ""));
        j++;
      }
      blocks.push({ type: "bullets", items });
      i = j;
      continue;
    }

    blocks.push({ type: "paragraph", text: line });
    i++;
  }

  return blocks;
}

function renderCalloutOrParagraph(text: string, sectionHeading: string, key: number) {
  const colonIdx = text.indexOf(":");
  const prefix = colonIdx > 0 && colonIdx < 48 ? text.slice(0, colonIdx).trim() : "";
  const rest = colonIdx > 0 && colonIdx < 48 ? text.slice(colonIdx + 1).trim() : text;
  const lowerPrefix = prefix.toLowerCase();
  const lowerHeading = sectionHeading.toLowerCase();

  // Emerald success callout
  if (
    lowerPrefix === "eligible for disconnect" ||
    lowerPrefix === "no third-party access" ||
    (lowerHeading.includes("we do not save your data") && key === 0)
  ) {
    const title = prefix || "We Do NOT Save Your Data";
    return (
      <div
        key={key}
        className="rounded-xl border border-emerald-200 bg-emerald-50 p-5"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
            <CheckIcon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-emerald-900">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-emerald-800 sm:text-base">
              {prefix ? rest : text}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Amber warning callout
  if (
    lowerPrefix === "important warning" ||
    lowerPrefix === "google play refund warning"
  ) {
    return (
      <div
        key={key}
        className="rounded-xl border border-amber-200 bg-amber-50 p-5"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white">
            <AlertTriangleIcon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-amber-900">{prefix}</h3>
            <p className="mt-1 text-sm leading-relaxed text-amber-800 sm:text-base">
              {rest}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Red alert callout
  if (
    lowerPrefix === "user responsibility" ||
    lowerPrefix === "refund request rejection" ||
    lowerPrefix === "defaulter user warning"
  ) {
    return (
      <div
        key={key}
        className="rounded-xl border border-red-200 bg-red-50 p-5"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500 text-white">
            {lowerPrefix === "refund request rejection" ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <AlertTriangleIcon className="h-4 w-4" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-red-900">{prefix}</h3>
            <p className="mt-1 text-sm leading-relaxed text-red-800 sm:text-base">
              {rest}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Blue info callout
  if (
    lowerPrefix === "conversation storage & monitoring" ||
    lowerPrefix === "auto-deletion" ||
    lowerPrefix === "key takeaway"
  ) {
    return (
      <div
        key={key}
        className="rounded-xl border border-blue-200 bg-blue-50 p-5"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
            {lowerPrefix === "auto-deletion" ? (
              <ClockIcon className="h-4 w-4" />
            ) : (
              <InfoCircleIcon className="h-4 w-4" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-blue-900">{prefix}</h3>
            <p className="mt-1 text-sm leading-relaxed text-blue-800 sm:text-base">
              {rest}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Numbered sub-items inside Terms & Conditions
  if (/^\d+\.\s/.test(prefix)) {
    return (
      <div
        key={key}
        className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-indigo-200"
      >
        <h3 className="text-sm font-bold text-slate-900 sm:text-base">
          {prefix}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{rest}</p>
      </div>
    );
  }

  return (
    <p
      key={key}
      className="text-sm leading-relaxed text-slate-600 sm:text-base"
    >
      {text}
    </p>
  );
}

function renderBulletBlock(
  title: string | undefined,
  items: string[],
  sectionHeading: string,
  key: number
) {
  const lowerTitle = (title || sectionHeading).toLowerCase();

  if (lowerTitle.includes("avoid becoming a defaulter")) {
    return (
      <div
        key={key}
        className="rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 p-6 text-white shadow-sm"
      >
        {title && (
          <h3 className="text-base font-bold text-white sm:text-lg">{title}</h3>
        )}
        <ul className="mt-3 space-y-2.5">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-slate-200 sm:text-base"
            >
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const isDontCollect = lowerTitle.includes("don't collect");
  const isConsequences = lowerTitle.includes("consequences");
  const isSafety = lowerTitle.includes("safety");

  const borderColor = isConsequences
    ? "border-red-500"
    : isSafety
      ? "border-amber-500"
      : "border-indigo-500";

  return (
    <div key={key} className={`border-l-4 ${borderColor} pl-5`}>
      {title && (
        <h3 className="mb-2.5 text-base font-bold text-slate-800">{title}</h3>
      )}
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm text-slate-600 sm:text-base"
          >
            {isDontCollect || isConsequences ? (
              <CloseIcon className="mt-1 h-4 w-4 shrink-0 text-red-500" />
            ) : isSafety ? (
              <ShieldCheckIcon className="mt-1 h-4 w-4 shrink-0 text-amber-500" />
            ) : (
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-indigo-600" />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SectionCard({ section, index }: { section: PolicySection; index: number }) {
  const theme = getSectionTheme(section.heading);
  const blocks = groupSectionBody(section.body);

  return (
    <section
      id={`section-${index}`}
      className="scroll-mt-36 space-y-5"
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.gradient} shadow-md`}
        >
          {theme.icon}
        </div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {section.heading}
        </h2>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="space-y-4">
          {blocks.map((block, idx) =>
            block.type === "bullets"
              ? renderBulletBlock(block.title, block.items, section.heading, idx)
              : renderCalloutOrParagraph(block.text, section.heading, idx)
          )}
        </div>
      </div>
    </section>
  );
}

export function PolicyDocumentView({
  app,
  title,
  policy,
  activeRoute,
  backHref,
}: PolicyDocumentViewProps) {
  const tabs = [
    { label: "App Detail", href: backHref || `/${app.slug}.html`, active: false },
    {
      label: "Privacy Policy",
      href: `/${app.slug}/private_policy.html`,
      active: activeRoute === "private_policy",
    },
    {
      label: "Refund Policy",
      href: `/${app.slug}/refund_policy.html`,
      active: activeRoute === "refund_policy",
    },
    {
      label: "Terms & Conditions",
      href: `/${app.slug}/terms_and_conditions.html`,
      active: activeRoute === "terms_and_conditions",
    },
  ];

  const supportEmail =
    app.slug === "speakanything"
      ? "support@speakanything.com"
      : "support@mysolarsupervisor.com";

  return (
    <div className="bg-slate-50 pb-16">
      {/* Dark Gradient Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/index.html" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-slate-500">
                  /
                </li>
                <li>
                  <Link
                    href={backHref || `/${app.slug}.html`}
                    className="font-medium text-slate-200 hover:text-white"
                  >
                    {app.name}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-slate-500">
                  /
                </li>
                <li className="font-semibold text-white">{title}</li>
              </ol>
            </nav>

            <a
              href={app.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <PlayStoreIcon className="h-3.5 w-3.5 text-emerald-400" />
              Google Play Store
            </a>
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-4 py-1.5 text-xs font-semibold text-indigo-200">
              <ShieldCheckIcon className="h-4 w-4 text-emerald-400" />
              <span>Your Privacy Matters • {COMPANY_INFO.name}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {app.name} — {title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {policy.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                Last Updated: {policy.effectiveDate}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono">
                {app.packageId}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Sub-Navigation */}
      <div className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="scrollbar-hide flex items-center justify-between gap-2 overflow-x-auto py-3">
            <div className="flex shrink-0 items-center gap-1.5">
              {tabs.map((tab) => (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    tab.active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-1 md:flex">
              {policy.sections.slice(0, 4).map((sec, idx) => (
                <a
                  key={sec.heading}
                  href={`#section-${idx}`}
                  className="whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                >
                  {sec.heading.replace(/^\d+\.\s*/, "").split("—")[0].trim()}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Policy Sections */}
      <div className="mx-auto mt-12 max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
        {policy.sections.map((section, index) => (
          <SectionCard key={section.heading} section={section} index={index} />
        ))}

        {/* Bottom CTA Banner */}
        <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-600 p-8 text-center text-white shadow-xl sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Have Questions About Our Policies?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
            If you have any questions or concerns regarding our {title}, please
            don&apos;t hesitate to contact {COMPANY_INFO.name}.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${supportEmail}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-indigo-700 shadow-lg transition-colors hover:bg-indigo-50"
            >
              <MailIcon className="h-4 w-4" />
              <span>{supportEmail}</span>
            </a>
            {supportEmail !== COMPANY_INFO.email && (
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>{COMPANY_INFO.email}</span>
              </a>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
