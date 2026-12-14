import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { reviewHighlight, reviewName } from "@/content/reviewHighlights";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingBand } from "@/components/shared/ClosingBand";
import { GlowButton } from "@/components/shared/GlowButton";
import { Reveal } from "@/components/shared/Reveal";
import { TONE_CLASS, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { getReviews } from "@/lib/reviews";

export const metadata: Metadata = pageMetadata({
  title: "Client Reviews",
  description:
    "What operators say about running their business on Nuvero AI infrastructure: voice agents, assistants and workflow systems in production, in their own words.",
  path: "/reviews",
});

// Running order of colour down the page: a sheet of colour, then plain paper.
const TONES: Tone[] = ["paper", "sand", "paper", "ink"];

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <>
      <PageHero
        tone="red"
        eyebrow={`What clients say · ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}`}
        lines={["Every review,", "in one place."]}
        subtitle="The unfiltered feedback from teams running their operations on our infrastructure, straight from the businesses we've shipped with."
        aside={<span aria-hidden className="pointer-events-none hidden h-72 select-none justify-center font-display text-[34rem] font-bold leading-[0.95] lg:flex">“</span>}
      >
        <GlowButton href="/contact" variant="inverse" withArrow>
          Work with us
        </GlowButton>
      </PageHero>

      {reviews.map((r, i) => {
        const { line, logo } = reviewHighlight(r);
        const name = reviewName(r);
        const paragraphs = r.quote.split(/\n\s*\n/);
        return (
          <section key={`${r.company}-${i}`} aria-label={`Review from ${name || r.company}`} className={cn("border-b-2 border-[var(--ink)]", TONE_CLASS[TONES[i % TONES.length]])}>
            <figure className="container-x py-14 md:py-20">
              <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
                <div className="flex flex-col justify-between gap-8">
                  {line ? (
                    <Reveal priority={i === 0}>
                      <p className="text-balance font-display text-title-1 font-bold leading-[1.12]!">“{line}”</p>
                    </Reveal>
                  ) : null}
                  <figcaption className="flex items-center gap-4">
                    {logo ? (
                      <Image src={logo} alt="" width={56} height={56} className="size-14 shrink-0 border-2 border-[var(--color-border)]" />
                    ) : (
                      <span aria-hidden className="grid size-14 shrink-0 place-items-center border-2 border-[var(--color-border)] font-display text-title-3 font-bold">{r.company.charAt(0) || r.initials}</span>
                    )}
                    <span className="flex flex-col">
                      <span className="text-body font-bold">{name || r.company}</span>
                      {name ? <span className="text-callout text-[var(--color-fg-muted)]">{[r.role, r.company].filter(Boolean).join(" · ")}</span> : null}
                    </span>
                  </figcaption>
                </div>
                <blockquote className={cn("flex flex-col gap-4 text-pretty text-[var(--color-fg)]", line ? "text-callout leading-relaxed" : "text-lead lg:order-first")}>
                  {paragraphs.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </blockquote>
              </div>
            </figure>
          </section>
        );
      })}

      <ClosingBand
        title="Your operation next?"
        body="Book a 30-minute call. We'll map your workflows and show you which manual work disappears first."
        href="/contact"
        cta={site.cta.primary}
      />
    </>
  );
}
