import type { Metadata } from "next";
import { pageMetadata, fitTitle, fitDescription } from "@/lib/seo";
import { SectorJsonLd } from "@/components/seo/schemas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingBand } from "@/components/shared/ClosingBand";
import { Reveal } from "@/components/shared/Reveal";
import { getSectorBySlug, sectorPaths, sectorSlug, serviceSlug } from "@/content/sectors";
import { sectorIcons, sectorTones } from "@/content/sectorIcons";

export function generateStaticParams() {
  return sectorPaths;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sector: string }>;
}): Promise<Metadata> {
  const { sector: slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) return { title: "Industry not found", robots: { index: false, follow: true } };

  // Skip system names containing "tools"/"services" (positioning rule: copy says
  // systems/infrastructure, never tools or services).
  const systems = sector.services
    .map((s) => s.name.replace(/^AI /, ""))
    .filter((name) => !/\b(tools?|services?)\b/i.test(name))
    .slice(0, 3);
  return pageMetadata({
    title: fitTitle(`AI Infrastructure for ${sector.label}`, `AI Automation for ${sector.label}`),
    description: fitDescription(
      `AI infrastructure for ${sector.label}: ${systems.join(", ")} and more.`,
      "Agents trained on your workflows, wired into your stack, owned by you.",
      "Built and shipped in weeks.",
    ),
    path: `/industries/${slug}`,
    image: { url: `/industries/${slug}/opengraph-image`, alt: `AI infrastructure for ${sector.label}` },
  });
}

export default async function SectorPage({ params }: { params: Promise<{ sector: string }> }) {
  const { sector: slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) notFound();

  const Icon = sectorIcons[sector.id];

  return (
    <>
      <SectorJsonLd sector={sector} />
      <PageHero
        tone={sectorTones[sector.id]}
        eyebrow={`${sector.services.length} systems for this industry`}
        back={{ href: "/industries", label: "All industries" }}
        lines={["AI automation for", `${sector.label}.`]}
        size="title"
        subtitle={sector.description}
        aside={Icon ? <Icon aria-hidden strokeWidth={0.7} className="mx-auto hidden size-72 lg:block xl:size-96" /> : null}
      />

      <section className="container-x section-y">
        <h2 className="sr-only">Systems we build for {sector.label}</h2>
        <ul className="border-t-2 border-[var(--color-border)]">
          {sector.services.map((service, index) => (
            <li key={service.name} className="border-b-2 border-[var(--color-border)]">
              <Reveal>
                <Link
                  href={`/industries/${sectorSlug(sector)}/${serviceSlug(service)}`}
                  className="group grid items-baseline gap-x-10 gap-y-2 py-7 md:grid-cols-[3rem_1.1fr_1fr_auto] md:py-9"
                >
                  <span className="eyebrow font-bold text-[var(--color-brand)]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-title-2 font-bold transition-colors group-hover:text-[var(--color-brand)]">{service.name}</h3>
                  <div className="flex flex-col gap-2">
                    <p className="text-pretty text-body text-[var(--color-fg-muted)]">{service.tagline}</p>
                    {service.stat ? <p className="eyebrow font-bold text-[var(--color-fg)]">{service.stat}</p> : null}
                  </div>
                  <ArrowUpRight aria-hidden className="hidden size-7 self-center transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-brand)] md:block" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <ClosingBand
        tone="sand"
        title="Which of these should you build first?"
        body={`A systems audit runs your ${sector.label} operation against every system on this page and hands you the sequence.`}
        href="/#automation-audit"
        cta="Request a systems audit"
      />
    </>
  );
}
