import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import type { services } from "@/content/services";
import { systemProof, workVisuals } from "@/content/workVisuals";
import { GlowButton } from "@/components/shared/GlowButton";
import { Reveal } from "@/components/shared/Reveal";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { Proof } from "@/components/work/Proof";
import { TONE_CLASS, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

type Service = (typeof services)[number];

// One catalogue entry. A system we can show running gets a full sheet of colour
// and its real screen; the rest stay on plain paper so the screens carry.
export function SystemEntry({ service, no, tone, flip }: { service: Service; no: string; tone: Tone; flip?: boolean }) {
  const proof = systemProof[service.slug];
  const visual = proof ? workVisuals[proof.slug] : undefined;
  const shot = visual?.shots?.[0];
  const Icon = service.icon;
  const onInk = tone === "ink" || tone === "red";

  const intro = (
    <div className={cn("flex min-w-0 flex-col items-start gap-5", shot && flip && "lg:order-2")}>
      <p className="eyebrow flex items-center gap-3 font-bold">
        <Icon aria-hidden className="size-6" strokeWidth={1.75} />
        {no}
      </p>
      <SplitReveal>
        <h2 className={cn("text-balance font-display font-bold", shot ? "text-title-1 leading-[1.12]!" : "text-title-2")}>{service.title}</h2>
      </SplitReveal>
      <p className="max-w-xl text-pretty text-lead text-[var(--color-fg-muted)]">{service.tagline}</p>
      <p className="eyebrow max-w-xl leading-relaxed text-[var(--color-fg-muted)]">{service.tech.join(" · ")}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <GlowButton href="/contact" variant="outline" size="sm" withArrow>
          Commission this system
        </GlowButton>
        {service.overviewUrl ? (
          <a href={service.overviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-callout font-semibold underline underline-offset-4">
            <ExternalLink aria-hidden className="size-4" /> See it in action
          </a>
        ) : null}
      </div>
      {proof ? (
        <Link href={`/work/${proof.slug}`} className="group flex min-h-11 items-center gap-3 text-callout">
          {visual?.logo ? <Image src={visual.logo} alt="" width={36} height={36} className="size-9 border-2 border-[var(--color-border)]" /> : null}
          <span>
            Running at <span className="font-semibold underline underline-offset-4">{proof.client}</span>
          </span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );

  const steps = (
    <div className="min-w-0">
      <h3 className="eyebrow font-bold">How the layer runs it</h3>
      <ol className={cn("mt-4 grid grid-cols-1", shot && "md:grid-cols-3 md:gap-8")}>
        {service.solution.slice(0, 3).map((point, i) => (
          <li key={point} className="flex gap-4 border-t-2 border-[var(--color-border)] py-4">
            <span className={cn("font-display text-title-3 font-bold", !onInk && "text-[var(--color-brand)]")}>{i + 1}</span>
            <span className="pt-0.5 text-callout leading-snug">{point}</span>
          </li>
        ))}
      </ol>
      <details className="group border-t-2 border-[var(--color-border)]">
        <summary className="eyebrow flex min-h-12 cursor-pointer list-none items-center gap-2 font-bold [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="inline-block text-base transition-transform group-open:rotate-45">+</span>
          Full spec: problem, method, deliverables
        </summary>
        <div className="flex max-w-3xl flex-col gap-5 pb-4 pt-1 text-callout text-[var(--color-fg-muted)]">
          <p>
            <span className="font-semibold text-[var(--color-fg)]">The problem. </span>
            {service.problem}
          </p>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-x-8">
            {[...service.solution.slice(3), ...service.deliverables].map((d) => (
              <li key={d} className="flex items-start gap-2.5">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--color-fg)]" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );

  return (
    <article id={service.slug} className={cn("scroll-mt-20 overflow-clip border-b-2 border-[var(--ink)]", TONE_CLASS[tone])}>
      {shot ? (
        <div className="container-x section-y flex flex-col gap-14">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {intro}
            <Proof shot={shot} label="Real screen · sample data" rotate={flip ? -2.5 : 2.5} drift={20} className={flip ? "lg:order-1 lg:-ml-20" : "lg:-mr-20"} />
          </div>
          {steps}
        </div>
      ) : (
        <div className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
          <Reveal>{intro}</Reveal>
          <Reveal delay={0.08}>{steps}</Reveal>
        </div>
      )}
    </article>
  );
}
