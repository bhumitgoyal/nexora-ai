"use client";

import { ShieldCheck, Terminal, Clock, Layers } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlowButton } from "@/components/shared/GlowButton";
import { Proof } from "@/components/work/Proof";
import { Reveal } from "@/components/shared/Reveal";
import { site } from "@/content/site";

const PILLARS = [
  {
    icon: Terminal,
    title: "Founder-built",
    description: "The person on your call is the engineer who ships it.",
  },
  {
    icon: Clock,
    title: "Demo every week",
    description: "Working software every 7 days. Never slide decks.",
  },
  {
    icon: ShieldCheck,
    title: "You own the code",
    description: "Runs in your cloud. Every repo is yours. No lock-in.",
  },
  {
    icon: Layers,
    title: "Battle-tested",
    description: "45+ systems live across 11 industries.",
  },
];

export function FounderTrust() {
  return (
    <section id="founder-engineering" className="band-sand border-t-2 border-[var(--color-border)] pt-24 md:pt-32">
      <div className="container-x">
        <SectionHeader
          align="left"
          big
          eyebrow="The engineering model"
          title="No account managers. No junior handoffs. Direct founder engineering."
          subtitle="One engineer, start to finish. Nothing lost in handoffs."
        />

        <Reveal delay={0.1}>
          <div className="sheet mt-14 grid grid-cols-1 gap-0 border-2 border-[var(--color-border)] md:grid-cols-2 lg:grid-cols-4 bg-[var(--color-bg-elev)]">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between border-b border-[var(--color-border)] p-8 md:border-b-0 md:border-r last:border-r-0 hover:bg-[var(--color-surface)] transition-colors"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center border border-[var(--color-border)] bg-[var(--color-bg)]">
                        <Icon className="size-5 text-[var(--color-brand)]" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[var(--color-brand)]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-title-3 font-bold text-[var(--color-fg)]">
                      {pillar.title}
                    </h3>

                    <p className="text-callout leading-snug text-[var(--color-fg-muted)]">
                      {pillar.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </Reveal>

      </div>

      {/* the person behind it, at full size */}
      <div className="band-ink relative mt-16 overflow-clip border-y-2 border-[var(--ink)] md:mt-24">
        <div className="container-x grid items-center gap-12 py-14 md:grid-cols-[1fr_0.8fr] md:py-20 lg:gap-20">
          <div className="flex flex-col items-start gap-6">
            <p className="eyebrow">Principal AI Engineer &amp; Founder</p>
            <h3 className="font-display text-display font-bold leading-[1.12]!">{site.founder.name}</h3>
            <p className="max-w-md text-lead text-[var(--color-fg-muted)]">Ships agentic systems that move real business metrics.</p>
            <p className="flex items-baseline gap-3 border-t-2 border-[var(--color-border)] pt-4">
              <span className="font-display text-title-1 font-bold">45+</span>
              <span className="text-callout text-[var(--color-fg-muted)]">live systems</span>
            </p>
            <GlowButton href="/about" variant="outline" withArrow>
              About the engineer
            </GlowButton>
          </div>
          <Proof
            shot={{ src: "/bhumit.webp", alt: `${site.founder.name}, founder of Nuvero AI`, portrait: true }}
            rotate={3}
            drift={24}
            sizes="(min-width: 768px) 34vw, 85vw"
            className="mx-auto w-full max-w-sm"
          />
        </div>
      </div>
    </section>
  );
}
