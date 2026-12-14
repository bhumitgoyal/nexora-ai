import type { ReactNode } from "react";
import { GlowButton } from "./GlowButton";
import { Reveal } from "./Reveal";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { TONE_CLASS, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

type ClosingBandProps = {
  tone?: Tone;
  eyebrow?: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  /** secondary link */
  children?: ReactNode;
  /** one oversized figure on the right, e.g. { value: "31.5", label: "hours a week" } */
  figure?: { value: string; label: string };
};

// The last thing on a page: one sheet of colour, one question, one button.
export function ClosingBand({ tone = "red", eyebrow, title, body, href, cta, children, figure }: ClosingBandProps) {
  return (
    <section className={cn("relative isolate overflow-hidden border-t-2 border-[var(--ink)]", TONE_CLASS[tone])}>
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-20" />
      <div className={cn("container-x section-y grid items-end gap-12", figure && "lg:grid-cols-[1.4fr_1fr] lg:gap-16")}>
        <div className="flex flex-col items-start gap-6">
          {eyebrow ? <p className="eyebrow text-[var(--color-fg)]">{eyebrow}</p> : null}
          <SplitReveal>
            <h2 className="text-balance font-display text-title-1 font-bold leading-[1.12]!">{title}</h2>
          </SplitReveal>
          <Reveal>
            <p className="max-w-xl text-pretty text-lead text-[var(--color-fg-muted)]">{body}</p>
          </Reveal>
          <div className="flex w-full flex-col items-start gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
            <GlowButton href={href} size="lg" variant="inverse" withArrow className="w-full sm:w-auto">{cta}</GlowButton>
            {children}
          </div>
        </div>
        {figure ? (
          <Reveal>
            <div className="border-t-2 border-[var(--color-fg)] pt-4 lg:text-right">
              <p className="font-display text-[clamp(5rem,15vw,12rem)] font-bold leading-none tracking-[-0.05em]">{figure.value}</p>
              <p className="mt-2 text-callout text-[var(--color-fg-muted)]">{figure.label}</p>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
