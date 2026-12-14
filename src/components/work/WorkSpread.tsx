import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/caseStudies";
import { workVisuals } from "@/content/workVisuals";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";
import { Proof } from "./Proof";

const TONES = {
  ink: { band: "bg-[var(--color-fg)] text-[var(--color-on-ink)]", muted: "text-[var(--color-on-ink-muted)]", rule: "border-[var(--color-on-ink)]/30", link: "border-[var(--color-on-ink)] hover:bg-[var(--color-on-ink)] hover:text-[var(--color-fg)]" },
  sand: { band: "bg-[var(--color-surface)] text-[var(--color-fg)]", muted: "text-[var(--color-fg-muted)]", rule: "border-[var(--color-border)]/30", link: "border-[var(--color-border)] hover:bg-[var(--color-fg)] hover:text-[var(--color-bg)]" },
  red: { band: "bg-[var(--color-brand)] text-white", muted: "text-white", rule: "border-white/40", link: "border-white hover:bg-white hover:text-[var(--color-brand)]" },
} as const;

// One deployment, one full-width sheet of colour: the name set as large as it
// will go, its three numbers, and the real screen hanging off the grid.
export function WorkSpread({ study, tone, flip, no }: { study: CaseStudy; tone: keyof typeof TONES; flip?: boolean; no: string }) {
  const t = TONES[tone];
  const { logo, shots = [], siteUrl } = workVisuals[study.slug] ?? {};
  const desk = shots.find((s) => !s.phone);
  const phone = shots.find((s) => s.phone);

  return (
    <section aria-label={study.client} className={cn("relative overflow-hidden border-b-2 border-[var(--color-border)]", t.band)}>
      <div className="container-x section-y grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className={cn("flex flex-col gap-6", flip && "lg:order-2")}>
          <div className="eyebrow flex items-center gap-3">
            {logo ? <Image src={logo} alt="" width={44} height={44} className="size-11 border-2 border-current" /> : null}
            <span>{no} · {study.industry}</span>
          </div>
          <SplitReveal>
            <h2 className="text-balance font-display text-display font-bold leading-[1.12]">{study.client}</h2>
          </SplitReveal>
          <Reveal>
            <p className={cn("max-w-xl text-pretty text-lead", t.muted)}>{study.title}</p>
          </Reveal>
          <dl className={cn("grid grid-cols-3 gap-4 border-t-2 pt-5", t.rule)}>
            {study.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end gap-1.5">
                <dt className={cn("text-[13px] leading-snug", t.muted)}>{r.label}</dt>
                <dd className="font-display text-title-3 font-bold leading-none md:text-title-2">{r.metric}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={`/work/${study.slug}`} className={cn("inline-flex min-h-12 items-center gap-2 border-2 px-6 text-callout font-semibold transition-colors", t.link)}>
              Read the deployment <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            {siteUrl ? (
              <a href={siteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 px-2 text-callout font-semibold underline underline-offset-4">
                {siteUrl.replace("https://", "")}
              </a>
            ) : null}
          </div>
        </div>

        {desk ? (
          <div className={cn("relative", phone && "pb-12 md:pb-16", flip ? "lg:-ml-24 lg:order-1" : "lg:-mr-24")}>
            <Proof shot={desk} label={siteUrl ? "Live site" : "Sample data"} rotate={flip ? -2.5 : 2.5} drift={20} />
            {phone ? <Proof shot={phone} rotate={-5} drift={44} sizes="(min-width: 1024px) 14vw, 28vw" className="absolute -bottom-2 left-[-2%] w-[27%] lg:-left-10" /> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
