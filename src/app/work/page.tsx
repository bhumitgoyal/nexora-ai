import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WorkHero } from "@/components/work/WorkHero";
import { WorkSpread } from "@/components/work/WorkSpread";
import { WorkGrid } from "@/components/work/WorkGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getDeployments } from "@/lib/deployments";

export const metadata: Metadata = pageMetadata({
  title: "Deployments: AI Systems in Production",
  description:
    "AI systems Nuvero has deployed across energy, wellness, e-commerce, real estate, PR and logistics, with the real metrics each one moved and live demos to try.",
  path: "/work",
});

// The deployments with screens worth a full-width sheet, in page order.
const SPREADS = [
  { slug: "figured-media-website", tone: "ink" },
  { slug: "southwest-gases-erp", tone: "sand" },
  { slug: "nuvero-outreach-engine", tone: "red" },
] as const;

export default async function WorkPage() {
  const deployments = await getDeployments();
  const spreads = SPREADS.flatMap(({ slug, tone }) => {
    const study = deployments.find((d) => d.slug === slug);
    return study ? [{ study, tone }] : [];
  });
  const rest = deployments.filter((d) => !spreads.some((s) => s.study.slug === d.slug));

  return (
    <>
      <WorkHero count={deployments.length} />

      {spreads.map((s, i) => (
        <WorkSpread key={s.study.slug} study={s.study} tone={s.tone} flip={i % 2 === 1} no={String(i + 1).padStart(2, "0")} />
      ))}

      <section aria-labelledby="work-log-title" className="container-x section-y">
        <SectionHeader id="work-log-title" align="left" eyebrow="The full log" title="Every other system on the sheet." className="mb-10" />
        <WorkGrid caseStudies={rest} />
      </section>

      <CtaBanner />
    </>
  );
}
