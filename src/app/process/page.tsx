import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { processSteps } from "@/content/process";
import { BuildSheet } from "@/components/process/BuildSheet";
import { TechStackMarquee } from "@/components/home/TechStackMarquee";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Governance } from "@/components/home/Governance";
import { AuditDeliverables } from "@/components/home/AuditDeliverables";

export const metadata: Metadata = pageMetadata({
  title: "Process: How We Build AI Infrastructure",
  description:
    "How Nuvero ships AI infrastructure in 6 weeks: a five-phase build sheet with weekly demos, KPIs instrumented from day one and sign-off only when it runs.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        tone="ink"
        eyebrow="How infrastructure gets built"
        lines={["Five phases.", "One thread."]}
        subtitle="No slide-ware, no mystery. Every deployment follows the same build sheet: weekly demos, KPI-instrumented from day one, signed off only when the system runs."
        aside={<PhaseLadder />}
      />

      <BuildSheet />
      <AuditDeliverables />
      <Governance />
      <TechStackMarquee />
      <CtaBanner />
    </>
  );
}

// The whole schedule at a glance: each phase steps in from the last, tied by
// the same red thread the build sheet follows below.
function PhaseLadder() {
  return (
    <ol className="relative flex flex-col border-l-4 border-[var(--color-brand)]">
      {processSteps.map((step, i) => (
        <li key={step.number} className="border-b border-[var(--color-fg)]/25 py-4 first:pt-0 last:border-b-0 last:pb-0" style={{ paddingLeft: `calc(1.25rem + ${i} * clamp(0.5rem, 2vw, 1.75rem))` }}>
          <a href={`#phase-${step.number}`} className="group flex min-h-11 items-baseline justify-between gap-4">
            <span className="font-display text-title-2 font-bold underline-offset-4 group-hover:underline">{step.title}</span>
            <span className="eyebrow shrink-0 text-[var(--color-fg-muted)]">{step.duration}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
