"use client";

import { motion } from "motion/react";
import { useId, useState, type KeyboardEvent } from "react";
import { DURATION, EASE } from "@/lib/motion";
import { site } from "@/content/site";
import { Building2, Megaphone, ShoppingBag, UtensilsCrossed, Stethoscope, Boxes, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlowButton } from "@/components/shared/GlowButton";
import { TONE_CLASS, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

type Offering = {
  icon: LucideIcon;
  label: string;
  tagline: string;
  description: string;
  solved: string[];
  href: string;
  tone: Tone;
};

const offerings: Offering[] = [
  {
    icon: Megaphone,
    label: "Marketing Agencies",
    tone: "red",
    tagline: "Scale delivery without scaling headcount.",
    description:
      "Problem-specific AI automation for agencies (report generation, campaign monitoring, client outreach) so your team ships better work faster and takes on more clients.",
    solved: [
      "Client report generation",
      "AI SEO & campaign monitoring",
      "Client outreach automation",
      "Lead nurturing sequences",
      "Client onboarding automation",
    ],
    href: "/what-we-offer#agencies",
  },
  {
    icon: ShoppingBag,
    label: "E-commerce Brands",
    tone: "sand",
    tagline: "Recover 15–20% of abandoned carts automatically, while you sleep.",
    description:
      "Custom AI automation for Shopify stores, DTC brands, and Amazon sellers: cart recovery, confirmation calls, lead generation, and workflow automation that compounds revenue.",
    solved: [
      "Cart recovery automation",
      "Instagram comments automation",
      "Order confirmation calls",
      "Personalized AI chatbot",
      "Lead generation systems",
      "Brand-aware inbound & outbound voice bots",
    ],
    href: "/what-we-offer#ecommerce",
  },
  {
    icon: UtensilsCrossed,
    label: "Hospitality & F&B",
    tone: "ink",
    tagline: "Deliver exceptional experiences, hands-free.",
    description:
      "AI-powered automation for restaurants, hotels, and food businesses: reservations, guest communication, staff scheduling, and demand forecasting, so your team focuses on service, not admin.",
    solved: [
      "Reservation & booking automation",
      "Guest inquiry & feedback handling",
      "Staff scheduling & shift reminders",
      "Menu update & promotion broadcasts",
      "Post-visit review follow-up flows",
    ],
    href: "/what-we-offer#restaurants",
  },
  {
    icon: Building2,
    label: "Real Estate & Property",
    tone: "ink",
    tagline: "Close faster. Manage smarter.",
    description:
      "Custom AI automation for property managers, agents, and developers: tenant communication, lead nurturing, listing generation, and document workflows that run 24/7 without your team touching them.",
    solved: [
      "Tenant inquiry & lease renewal automation",
      "AI-powered property lead nurturing",
      "Rental payment reminders & follow-ups",
      "Listing description generation",
      "Maintenance request routing",
      "Property inspection report automation",
    ],
    href: "/what-we-offer#realestate",
  },
  {
    icon: Stethoscope,
    label: "Healthcare & Clinics",
    tone: "sand",
    tagline: "Cut front-desk admin by ~30%. Every reminder, intake form, and follow-up runs itself.",
    description:
      "Intelligent automation for clinics, diagnostic centres, and health providers: appointment scheduling, patient reminders, intake forms, and follow-up workflows that reduce no-shows and free your staff.",
    solved: [
      "Appointment booking & rescheduling",
      "Patient reminder & follow-up calls",
      "Intake form & document automation",
      "Insurance pre-auth follow-ups",
      "Post-visit care instruction delivery",
    ],
    href: "/industries/healthcare",
  },
  {
    icon: Boxes,
    label: "B2B & SaaS Teams",
    tone: "red",
    tagline: "Win back ~40% of your ops team's week. The busywork between your tools, gone.",
    description:
      "Custom internal tools and operations automation for B2B and SaaS teams: the dashboards, CRM hygiene, onboarding, and cross-tool data shuffling that quietly eats the week, so your people build pipeline, not spreadsheets.",
    solved: [
      "Custom internal tools & dashboards",
      "CRM hygiene & data enrichment",
      "Cross-tool workflow automation",
      "Client onboarding & provisioning",
      "Automated ops & pipeline reporting",
      "Renewal & churn-risk alerts",
    ],
    href: "/what-we-offer#b2b",
  },
];

// Real Estate leads the offering line-up.
const orderedOfferings = [
  ...offerings.filter((o) => o.label === "Real Estate & Property"),
  ...offerings.filter((o) => o.label !== "Real Estate & Property"),
];

// One industry at a time instead of six text-heavy cards: pick your industry,
// see the promise in one line and the systems already running as a numbered
// ledger. (Progressive disclosure — the detail lives on /what-we-offer.)
export function WhatWeOffer() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const item = orderedOfferings[active];
  const Icon = item.icon;

  const onKey = (e: KeyboardEvent) => {
    const n = orderedOfferings.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (active + 1) % n :
      e.key === "ArrowUp" || e.key === "ArrowLeft" ? (active - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <section className={cn("relative isolate overflow-hidden border-y-2 border-[var(--ink)]", TONE_CLASS[item.tone])}>
      {/* the industry's mark, printed oversized and running off the sheet */}
      <Icon aria-hidden strokeWidth={0.6} className="absolute -bottom-20 -right-20 -z-10 size-80 opacity-[0.12] md:-right-12 md:size-[36rem]" />
      <div className="container-x section-y">
        <SectionHeader align="left" big eyebrow="The infrastructure · pick your industry" title="One AI layer, shaped to how your industry works." />

        <div
          role="tablist"
          aria-label="Industries"
          onKeyDown={onKey}
          className="scrollbar-hide -mx-6 mt-10 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0"
        >
          {orderedOfferings.map((o, i) => {
            const TabIcon = o.icon;
            const selected = i === active;
            return (
              <button
                key={o.label}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "inline-flex min-h-12 shrink-0 items-center gap-2.5 whitespace-nowrap border-2 border-[var(--color-fg)] px-4 text-callout font-semibold",
                  selected ? "bg-[var(--color-fg)] text-[var(--color-bg)]" : "text-[var(--color-fg)]",
                )}
              >
                <TabIcon aria-hidden className="size-4" />
                {o.label}
              </button>
            );
          })}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="mt-12 min-h-[34rem] md:min-h-[24rem]">
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE }}
            className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
          >
            <div className="flex flex-col items-start gap-6">
              <h3 className="text-balance font-display text-title-2 font-bold">{item.tagline}</h3>
              <p className="max-w-lg text-pretty text-body text-[var(--color-fg-muted)]">{item.description}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <GlowButton href={item.href} variant="inverse" withArrow>
                  See the full map
                </GlowButton>
                <GlowButton href="/contact" variant="outline">
                  {site.cta.primary}
                </GlowButton>
              </div>
            </div>
            <div>
              <p className="eyebrow font-bold">Running in production</p>
              <ol className="mt-3 border-t-2 border-[var(--color-border)]">
                {item.solved.map((a, idx) => (
                  <li key={a} className="flex min-h-14 items-center gap-5 border-b border-[var(--color-border)] py-2 text-body font-semibold">
                    <span className="eyebrow w-6 font-bold">{String(idx + 1).padStart(2, "0")}</span>
                    {a}
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
