import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { briefingTone } from "@/lib/briefingTone";
import { TONE_CLASS } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { briefings, featuredBriefing } from "@/content/briefings";

export const metadata: Metadata = pageMetadata({
  title: "Intelligence Briefings on AI Infrastructure",
  description:
    "Nuvero's briefings on AI infrastructure: readiness rubrics, field notes and positions on building, running and owning the layer your business runs on.",
  path: "/briefings",
});

function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function BriefingsPage() {
  const sorted = [...briefings].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <>
      <PageHero
        tone="sand"
        eyebrow={`Intelligence briefings · ${sorted.length} entries`}
        lines={["Notes from", "the infrastructure", "layer."]}
        size="title"
        subtitle="Rubrics, field notes, and positions on what it actually takes to run AI in production. Written for the people who have to own the result."
        aside={
          /* the flagship, as a printed cover */
          <Link
            href={`/briefings/${featuredBriefing.slug}`}
            className="band-ink group relative mx-auto flex aspect-[4/5] w-full max-w-sm rotate-2 flex-col justify-between border-2 border-[var(--ink)] p-7 shadow-[8px_8px_0_var(--color-brand)] transition-transform duration-300 hover:rotate-0 md:p-9"
          >
            <span className="eyebrow flex items-center justify-between gap-4">
              <span>{featuredBriefing.category}</span>
              <span>{featuredBriefing.readMins} min read</span>
            </span>
            <span className="font-display text-title-2 font-bold">{featuredBriefing.title}</span>
            <span className="flex items-end justify-between gap-6 border-t-2 border-[var(--color-border)] pt-4">
              <span className="text-callout text-[var(--color-fg-muted)]">{featuredBriefing.dek}</span>
              <ArrowUpRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </Link>
        }
      />

      <section aria-label="All briefings" className="container-x section-y">
        <ul className="border-t-2 border-[var(--color-border)]">
          {sorted.map((b) => (
            <li key={b.slug} className="border-b-2 border-[var(--color-border)]">
              <Link href={`/briefings/${b.slug}`} className="group grid items-start gap-x-10 gap-y-3 py-7 md:grid-cols-[9rem_1.3fr_1fr_auto] md:py-8">
                <span className="flex items-center gap-4 md:flex-col md:items-start md:gap-2.5">
                  <span className={cn("eyebrow border-2 border-[var(--ink)] px-2 py-1 font-bold", TONE_CLASS[briefingTone(b.category)])}>{b.category}</span>
                  <span className="eyebrow text-[var(--color-fg-muted)]">{fmt(b.date)}</span>
                </span>
                <h2 className="text-balance font-display text-title-2 font-bold transition-colors group-hover:text-[var(--color-brand)]">{b.title}</h2>
                <p className="text-callout leading-relaxed text-[var(--color-fg-muted)]">{b.dek}</p>
                <span className="eyebrow flex items-center gap-3 text-[var(--color-fg-muted)]">
                  {b.readMins} min
                  <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
