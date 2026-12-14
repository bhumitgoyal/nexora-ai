import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MaskReveal } from "./MaskReveal";
import { Reveal } from "./Reveal";
import { TONE_CLASS, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  tone: Tone;
  eyebrow: string;
  /** one entry per printed line; long lines still wrap on phones */
  lines: string[];
  subtitle: ReactNode;
  /** "display" for short headlines, "title" for longer ones */
  size?: "display" | "title";
  back?: { href: string; label: string };
  /** give the headline more room than the aside */
  wide?: boolean;
  /** buttons */
  children?: ReactNode;
  /** right-hand column on desktop, below the copy on phones */
  aside?: ReactNode;
};

// Every inner page opens on one full-width sheet of colour with the headline
// set large. What sits beside it (aside) is what makes each page its own.
export function PageHero({ tone, eyebrow, lines, subtitle, size = "display", back, wide, children, aside }: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden border-b-2 border-[var(--ink)]", TONE_CLASS[tone])}>
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-20" />
      <div className={cn("container-x grid items-center gap-12 py-12 md:py-20 lg:py-24", aside && "lg:gap-14", aside && (wide ? "lg:grid-cols-[1.75fr_1fr]" : "lg:grid-cols-[1.1fr_1fr]"))}>
        <div className="flex min-w-0 flex-col items-start gap-6">
          <Reveal priority>
            {back ? (
              <Link href={back.href} className="eyebrow mb-1 flex min-h-11 w-fit items-center gap-2 text-[var(--color-fg)] underline-offset-4 hover:underline">
                <ArrowLeft aria-hidden className="size-4" /> {back.label}
              </Link>
            ) : null}
            <p className="eyebrow text-[var(--color-fg)]">{eyebrow}</p>
          </Reveal>
          <h1 className={cn("font-display font-bold", size === "display" ? "text-display" : "text-title-1", "leading-[1.12]!")}>
            {lines.map((line, i) => (
              // the trailing space keeps the lines apart for search engines and screen readers
              <Fragment key={line}>
                <MaskReveal priority delay={0.05 + i * 0.06}>{line}</MaskReveal>{" "}
              </Fragment>
            ))}
          </h1>
          {/* often the largest text on a phone: never faded in */}
          <p className="max-w-xl text-pretty text-lead text-[var(--color-fg-muted)]">{subtitle}</p>
          {children ? <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap">{children}</div> : null}
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </div>
    </section>
  );
}
