"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight, Mic, Bot, Megaphone, Truck, Target, Search, Boxes, FileText, Send, ShieldCheck, Clapperboard } from "lucide-react";
import { workVisuals } from "@/content/workVisuals";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Tilt } from "@/components/fx/Tilt";

type WorkItem = {
  no: string;
  client: string;
  industry: string;
  headline: string;
  highlights: string[];
  impact: { metric: string; label: string }[];
  href: string;
  icon: React.ElementType;
  openSource?: boolean;
  /** Card picture when the deployment has no real screen in workVisuals. */
  image?: string;
};

const workItems: WorkItem[] = [
  {
    no: "01",
    href: "/work/figured-media-website",
    client: "Figured Media",
    industry: "Marketing & Media",
    headline: "A creator agency's site built around its own films, with every enquiry sorted by who sent it",
    icon: Clapperboard,
    highlights: [
      "Short silent films drive the hero, work cards, and solutions page",
      "Separate ways in for brands and for creators",
      "News and FAQs change without touching a layout",
      "Static pages with no server to run",
    ],
    impact: [
      { metric: "26", label: "short films cut and placed" },
      { metric: "3", label: "enquiry streams, each with its own tab" },
      { metric: "0", label: "servers to maintain" },
    ],
  },
  {
    no: "02",
    href: "/work/southwest-gases-voice-concierge",
    image: "/posters/southwest-gases-voice-concierge.webp",
    client: "Southwest Gases",
    industry: "Energy & Utilities",
    headline: "Every inbound call answered in <60s · every new lead followed up in <5 min",
    icon: Mic,
    highlights: [
      "Answers inbound calls 24/7, first ring every time",
      "Auto-calls new leads within seconds of enquiry",
      "Captures and structures every lead's data automatically",
      "Logs call summaries no manual note entry needed",
    ],
    impact: [
      { metric: "<60s", label: "follow-up time (was ~4 hours)" },
      { metric: "100%", label: "follow-up consistency" },
      { metric: "0", label: "manual call notes entered" },
    ],
  },
  {
    no: "03",
    href: "/work/gohappy-club-member-assistant",
    image: "/posters/gohappy-club-member-assistant.webp",
    client: "GoHappy Club",
    industry: "Senior Wellness · D2C",
    headline: "92% of queries self-served in 6 languages · LLM cost down ~60%",
    icon: Bot,
    highlights: [
      "Understands Hinglish and 5 other Indian languages",
      "Smart semantic caching for sub-50ms repeat responses",
      "Human escalation when genuinely uncertain",
      "Auto-filters spam and forwarded content",
    ],
    impact: [
      { metric: "70%+", label: "cache hit rate" },
      { metric: "~60%", label: "lower LLM inference cost" },
      { metric: "<50ms", label: "response time on cached queries" },
    ],
  },
  {
    no: "04",
    href: "/work/ai-marketing-campaign-orchestrator",
    image: "/workflows/ai-marketing-campaign-orchestrator.webp",
    client: "Marketrz Agency",
    industry: "Marketing & Media",
    headline: "Full campaign kit in <15 min · down from 2 days, across 6+ channels",
    icon: Megaphone,
    highlights: [
      "Generates ad copy across all major platforms",
      "Creates personalised customer email sequences",
      "Produces WhatsApp broadcast campaigns",
      "Generates push notification variants with A/B splits",
    ],
    impact: [
      { metric: "<15 min", label: "campaign creation (was ~2 days)" },
      { metric: "6+", label: "channels covered from one brief" },
      { metric: "100%", label: "consistent brand voice, every time" },
    ],
  },
  {
    no: "05",
    href: "/work/southwest-gases-delivery-schedule",
    client: "Southwest Gases",
    industry: "Energy & Utilities",
    headline: "Zero daily ops calls · 100% route visibility, full audit trail",
    icon: Truck,
    highlights: [
      "Manage all delivery routes from one central portal",
      "Push live status updates to drivers instantly",
      "Weekly delivery performance summaries auto-generated",
      "Full operational change history and audit trail",
    ],
    impact: [
      { metric: "0", label: "daily ops coordination calls needed" },
      { metric: "100%", label: "route visibility in real time" },
      { metric: "Full", label: "audit trail of every change made" },
    ],
  },
  {
    no: "06",
    href: "/work/southwest-gases-erp",
    client: "Southwest Gases",
    industry: "Energy & Utilities",
    headline: "Month-end from days to minutes · every invoice reconciled to QuickBooks on its own",
    icon: Boxes,
    highlights: [
      "Runs order entry, deliveries, cylinder rents, and invoicing in one system",
      "Invoices build themselves on delivery and sync straight to QuickBooks",
      "Drivers see documents with no price, rate, or balance anywhere",
      "Nightly jobs pull payment status and reconcile any failed sync",
    ],
    impact: [
      { metric: "Days → min", label: "month-end invoicing and reconciliation" },
      { metric: "0", label: "prices or balances shown to any driver" },
      { metric: "100%", label: "of invoices reconciled to QuickBooks" },
    ],
  },
  {
    no: "07",
    href: "/work/linkedin-lead-intelligence-engine",
    image: "/workflows/linkedin-lead-intelligence-engine.webp",
    client: "Multi-Client Deployment",
    industry: "B2B SaaS & Agencies",
    headline: "100% automated top-of-funnel · near-zero marginal lead cost, zero manual research",
    icon: Target,
    highlights: [
      "Finds and qualifies leads without human input",
      "Enriches each prospect with contextual data",
      "Sends personalised outreach at scale",
      "AI voice agents follow up hot leads automatically",
    ],
    impact: [
      { metric: "100%", label: "automated top-of-funnel prospecting" },
      { metric: "Zero", label: "manual prospect research hours" },
      { metric: "94%", label: "lower lead cost vs. prior vendors" },
    ],
  },
  {
    no: "08",
    href: "/work",
    image: "/proj-sba.jpeg",
    client: "SBA.gov Research Workflow",
    industry: "Government & SMB Data",
    headline: "1,000s of hidden SMBs found per run · hours of research collapsed to minutes",
    icon: Search,
    highlights: [
      "Scrapes SBA listings for registered small businesses",
      "Surfaces hidden businesses not indexed by Google",
      "Extracts websites, socials, and contact details",
      "Outputs clean, structured, ready-to-use lead lists",
    ],
    impact: [
      { metric: "Hours → min", label: "research time per batch" },
      { metric: "1000s", label: "of SMBs found per automated run" },
      { metric: "$0", label: "recurring tool or data cost" },
    ],
    openSource: true,
  },
  {
    no: "09",
    href: "/work/adfactors-pr-wire-booking",
    image: "/posters/adfactors-pr-wire-booking.webp",
    client: "Adfactors PR",
    industry: "PR & Communications",
    headline: "178 wire rate cards to a client-ready PDF quote in minutes, not hours",
    icon: FileText,
    highlights: [
      "One live catalogue of every domestic and international wire",
      "Single-window builder that prices a request as you go",
      "Client-ready PDF quotes generated in the browser",
      "Admin console for Partnerships to edit any rate live",
    ],
    impact: [
      { metric: "178", label: "rate cards unified into one catalogue" },
      { metric: "Minutes", label: "to a client-ready quote, was hours" },
      { metric: "1", label: "source of truth, edited in real time" },
    ],
  },
  {
    no: "10",
    href: "/work/nuvero-outreach-engine",
    client: "Nuvero AI",
    industry: "Sales & Outreach",
    headline: "A full outreach pipeline reviewed in ~10 minutes a day, with a human gating every send",
    icon: Send,
    highlights: [
      "Discovers, dedupes, and scores leads before you look",
      "Resolves contacts with provenance and a confidence score",
      "Drafts each email under strict no-invented-facts guards",
      "Throttled, capped sending to protect the domain",
    ],
    impact: [
      { metric: "~10 min", label: "daily review to run the pipeline" },
      { metric: "0", label: "emails sent without human approval" },
      { metric: "100%", label: "of contacts carry provenance" },
    ],
  },
  {
    no: "11",
    href: "/work/digital-protection-desk",
    image: "/posters/digital-protection-desk.webp",
    client: "Public Institution",
    industry: "Brand & Reputation Protection",
    headline: "Copied videos traced to the original, with the copyright complaint already filled in",
    icon: ShieldCheck,
    highlights: [
      "Matches cropped, flipped, or re-voiced copies to the source video",
      "Finds impersonator accounts and look-alike websites",
      "Picks the right reporting route for each case",
      "Staff approve every complaint before it is filed",
    ],
    impact: [
      { metric: "3,200+", label: "look-alike domains checked nightly" },
      { metric: "24", label: "scheduled watch jobs" },
      { metric: "1 card", label: "per case, ready to file" },
    ],
  },
];

function WorkCard({ item }: { item: WorkItem }) {
  const { logo, shots } = workVisuals[item.href.replace("/work/", "")] ?? {};
  const image = shots?.[0].src ?? item.image;
  return (
    <Link
      href={item.href}
      data-cursor="Open"
      className="group relative flex h-full w-[min(400px,84vw)] shrink-0 snap-start flex-col overflow-hidden border-2 border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-fg)] transition-shadow duration-200 hover:shadow-[var(--shadow-hard-brand)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-[var(--color-border)] bg-white">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 480px) 400px, 84vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : null}
        <span className="eyebrow absolute right-0 top-0 bg-[var(--color-brand)] px-2.5 py-1.5 text-white">{item.no}</span>
      </div>
      <div className="flex items-center gap-3 border-b-2 border-[var(--color-border)] px-5 py-3.5">
        {logo ? <Image src={logo} alt="" width={40} height={40} className="size-10 shrink-0 border border-[var(--color-border)]" /> : null}
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-display text-title-3 font-semibold">{item.client}</span>
          <span className="eyebrow text-[var(--color-fg-muted)]">{item.industry}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5">
        <div className="flex items-start gap-2.5">
          <item.icon aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--color-brand)]" />
          <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-[var(--color-fg)]">
            {item.headline}
          </h3>
        </div>

        {/* the numbers are the story — big, three of them, one line each */}
        <dl className="mt-auto flex flex-col border-t-2 border-[var(--color-border)]">
          {item.impact.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)]/25 py-3 last:border-b-0">
              <dt className="text-callout text-[var(--color-fg-muted)]">{r.label}</dt>
              <dd className="shrink-0 font-display text-2xl font-bold tabular-nums leading-none text-[var(--color-brand)]">{r.metric}</dd>
            </div>
          ))}
        </dl>
        <span className="eyebrow inline-flex items-center gap-1 text-[var(--color-fg)] group-hover:text-[var(--color-brand)]">
          Read the deployment <ArrowUpRight aria-hidden className="size-3.5" />
        </span>
      </div>
    </Link>
  );
}

// A rail the reader drives — no auto-scroll (HIG: no time-limited UI; show
// partial content at the edge so it's obvious there's more).
export function FeaturedWork() {
  const railRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = railRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(update, []);

  const page = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="featured-work-title" className="section-y relative overflow-hidden border-y-2 border-[var(--color-border)] bg-[var(--color-fg)] text-[var(--color-on-ink)]">
      <div className="container-x mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-3xl flex-col gap-5">
          <span className="eyebrow inline-flex items-center gap-2 text-[var(--color-on-ink)]">
            <span aria-hidden className="size-1.5 bg-[var(--color-brand)]" />
            Deployments
          </span>
          <SplitReveal>
            <h2 id="featured-work-title" className="text-balance font-display text-title-1 font-bold leading-[1.12]">
              Real systems. Real screens.
            </h2>
          </SplitReveal>
          <p className="max-w-xl text-pretty text-lead text-[var(--color-on-ink-muted)]">
            Every deployment starts with a number. Here is where it landed.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => page(-1)} disabled={edge.start} aria-label="Previous deployments" className="press inline-flex size-12 items-center justify-center border-2 border-[var(--color-on-ink)] transition-colors hover:bg-[var(--color-on-ink)] hover:text-[var(--color-fg)] disabled:pointer-events-none disabled:opacity-40">
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={edge.end} aria-label="Next deployments" className="press inline-flex size-12 items-center justify-center border-2 border-[var(--color-on-ink)] transition-colors hover:bg-[var(--color-on-ink)] hover:text-[var(--color-fg)] disabled:pointer-events-none disabled:opacity-40">
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>

      <ul
        ref={railRef}
        data-cursor="Drag"
        onScroll={update}
        className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 pb-3 md:scroll-px-10 md:px-10 xl:scroll-px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] xl:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
      >
        {workItems.map((item) => (
          <li key={item.no} className="flex">
            <Tilt className="flex">
              <WorkCard item={item} />
            </Tilt>
          </li>
        ))}
      </ul>

      <div className="container-x mt-10 flex">
        <Link
          href="/work"
          className="press inline-flex min-h-12 items-center gap-2 border-2 border-[var(--color-on-ink)] px-6 text-callout font-semibold transition-colors hover:bg-[var(--color-on-ink)] hover:text-[var(--color-fg)]"
        >
          All deployments
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
