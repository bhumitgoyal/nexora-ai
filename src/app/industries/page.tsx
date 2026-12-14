import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingBand } from "@/components/shared/ClosingBand";
import { GlowButton } from "@/components/shared/GlowButton";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { TONE_CLASS } from "@/lib/tones";
import { cn } from "@/lib/utils";
import { sectors, sectorSlug, serviceSlug } from "@/content/sectors";
import { sectorIcons, sectorTones } from "@/content/sectorIcons";

// This route used to redirect straight to /what-we-offer, which meant nothing
// linked to it and it had no reason to exist. It is now the hub: the one page
// that connects to every sector and every sector-service landing page.
export const metadata: Metadata = pageMetadata({
  title: "AI Infrastructure by Industry",
  description:
    "AI systems built for real estate, e-commerce, marketing agencies, restaurants and B2B SaaS, each mapped to the workflows we automate end to end in your stack.",
  path: "/industries",
});

export default function IndustriesPage() {
  const systemCount = sectors.reduce((total, sector) => total + sector.services.length, 0);

  return (
    <>
      <PageHero
        tone="paper"
        eyebrow="Industries"
        size="title"
        lines={["The same layer,", "built for", "your industry."]}
        subtitle={`Every operation has a different set of workflows worth automating. These are the ${systemCount} systems we build most often, grouped by the industry they were shaped for. Each one is a real workflow, wired into the tools you already run.`}
        aside={
          <nav aria-label="Jump to an industry" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {sectors.map((sector, i) => {
              const Icon = sectorIcons[sector.id];
              return (
                <a
                  key={sector.id}
                  href={`#${sectorSlug(sector)}`}
                  className={cn(
                    "press flex min-h-28 flex-col justify-between gap-4 border-2 border-[var(--ink)] p-4 shadow-[var(--shadow-hard-sm)] md:min-h-36",
                    i === sectors.length - 1 && "col-span-2 sm:col-span-1 lg:col-span-2",
                    TONE_CLASS[sectorTones[sector.id]],
                  )}
                >
                  {Icon ? <Icon aria-hidden strokeWidth={1.25} className="size-8 md:size-10" /> : null}
                  <span className="font-display text-title-3 font-bold">{sector.label.replace("-", "\u2011")}</span>
                </a>
              );
            })}
          </nav>
        }
      />

      {sectors.map((sector) => {
        const Icon = sectorIcons[sector.id];
        const slug = sectorSlug(sector);
        return (
          <section
            key={sector.id}
            id={slug}
            className={cn("relative isolate scroll-mt-16 overflow-hidden border-b-2 border-[var(--ink)]", TONE_CLASS[sectorTones[sector.id]])}
          >
            {/* the industry's mark, printed oversized and running off the sheet */}
            {Icon ? <Icon aria-hidden strokeWidth={0.6} className="absolute -bottom-16 -right-16 -z-10 size-72 opacity-[0.13] md:-right-10 md:size-[30rem]" /> : null}
            <div className="container-x section-y grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div className="flex flex-col items-start gap-6">
                <SplitReveal>
                  <h2 className="font-display text-title-1 font-bold leading-[1.12]!">
                    <Link href={`/industries/${slug}`} className="underline-offset-8 hover:underline">{sector.label}</Link>
                  </h2>
                </SplitReveal>
                <p className="max-w-lg text-pretty text-lead text-[var(--color-fg-muted)]">{sector.description}</p>
                <GlowButton href={`/industries/${slug}`} variant="outline" withArrow>
                  All {sector.services.length} systems
                </GlowButton>
              </div>
              <ul className="border-t-2 border-[var(--color-border)]">
                {sector.services.map((service) => (
                  <li key={service.name} className="border-b border-[var(--color-border)]">
                    <Link
                      href={`/industries/${slug}/${serviceSlug(service)}`}
                      className="group flex min-h-14 items-center justify-between gap-4 py-2 text-body font-semibold"
                    >
                      <span className="underline-offset-4 group-hover:underline">{service.name}</span>
                      <ArrowUpRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <ClosingBand
        tone="sand"
        title="Not sure which of these your operation needs?"
        body="A systems audit maps your workflows against the ones above and tells you which system to build first, and which to leave alone."
        href="/#automation-audit"
        cta="Request a systems audit"
      />
    </>
  );
}
