import type { Metadata } from "next";
import { pageMetadata, fitTitle, fitDescription } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingBand } from "@/components/shared/ClosingBand";
import { sectorTones } from "@/content/sectorIcons";
import { site } from "@/content/site";
import {
  getSectorBySlug,
  getServiceBySlug,
  sectorSlug,
  serviceSlug,
  solutionPaths,
} from "@/content/sectors";

export function generateStaticParams() {
  return solutionPaths;
}

type Params = Promise<{ sector: string; service: string }>;

async function resolve(params: Params) {
  const { sector: sectorParam, service: serviceParam } = await params;
  const sector = getSectorBySlug(sectorParam);
  if (!sector) return null;
  const service = getServiceBySlug(sector, serviceParam);
  if (!service) return null;
  return { sector, service, sectorParam, serviceParam };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return { title: "System not found", robots: { index: false, follow: true } };
  const { sector, service, sectorParam, serviceParam } = found;

  return pageMetadata({
    // The title carries the sector because that pairing is the search this page
    // is meant to answer, e.g. "AI Lead Nurturing Agent for Real Estate".
    title: fitTitle(`${service.name} for ${sector.label}`),
    description: fitDescription(
      service.tagline,
      `A Nuvero AI system for ${sector.label}, trained on your workflows and wired into your stack.`,
      "You own the code.",
    ),
    path: `/industries/${sectorParam}/${serviceParam}`,
    image: {
      url: `/industries/${sectorParam}/${serviceParam}/opengraph-image`,
      alt: `${service.name} for ${sector.label}`,
    },
  });
}

export default async function ServicePage({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) notFound();
  const { sector, service, sectorParam, serviceParam } = found;

  const related = sector.services.filter((candidate) => candidate.name !== service.name).slice(0, 4);
  const pageUrl = `${site.url}/industries/${sectorParam}/${serviceParam}`;

  // Service + breadcrumb structured data. `provider` points at the same
  // Organization @id declared in components/seo/JsonLd, so these pages attach
  // to the existing entity instead of describing an unrelated company.
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}/#service`,
        name: `${service.name} for ${sector.label}`,
        serviceType: service.name,
        description: service.how,
        url: pageUrl,
        provider: { "@id": `${site.url}/#organization` },
        audience: { "@type": "BusinessAudience", audienceType: sector.label },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Industries", item: `${site.url}/industries` },
          {
            "@type": "ListItem",
            position: 3,
            name: sector.label,
            item: `${site.url}/industries/${sectorParam}`,
          },
          { "@type": "ListItem", position: 4, name: service.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />

      <article>
        <PageHero
          tone={sectorTones[sector.id]}
          eyebrow={`Built for ${sector.label}`}
          size="title"
          back={{ href: `/industries/${sectorParam}`, label: sector.label }}
          lines={[`${service.name} for ${sector.label}`]}
          subtitle={service.tagline}
          aside={
            service.stat ? (
              <p className="border-y-2 border-[var(--color-border)] py-8 text-balance font-display text-title-1 font-bold leading-[1.12]!">{service.stat}</p>
            ) : null
          }
        />

        <section className="container-x section-y grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="font-display text-title-2 font-bold">How it works</h2>
          <p className="max-w-[65ch] text-pretty text-lead text-[var(--color-fg)]">{service.how}</p>
        </section>

        <section className="band-sand border-t-2 border-[var(--color-border)]">
          <div className="container-x section-y">
            <h2 className="font-display text-title-2 font-bold">The workflow</h2>
            <p className="mt-3 max-w-xl text-body text-[var(--color-fg-muted)]">
              Every step below runs unattended. Your team is involved only where the system is
              designed to hand off.
            </p>
            <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {service.steps.map((step, index) => (
                <li key={step.name} className="flex gap-5 border-t-2 border-[var(--color-border)] py-6">
                  <span className="font-display text-title-1 font-bold leading-none tabular-nums">{index + 1}</span>
                  <div>
                    <p className="font-display text-title-3 font-bold">{step.name}</p>
                    <p className="mt-1 text-callout text-[var(--color-fg-muted)]">{step.sub}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="container-x section-y">
            <h2 className="font-display text-title-2 font-bold">Also built for {sector.label}</h2>
            <ul className="mt-8 border-t-2 border-[var(--color-border)]">
              {related.map((candidate) => (
                <li key={candidate.name} className="border-b border-[var(--color-border)]">
                  <Link
                    href={`/industries/${sectorSlug(sector)}/${serviceSlug(candidate)}`}
                    className="group grid items-baseline gap-x-10 gap-y-1 py-5 md:grid-cols-[1fr_1.3fr_auto]"
                  >
                    <span className="font-display text-title-3 font-bold transition-colors group-hover:text-[var(--color-brand)]">{candidate.name}</span>
                    <span className="text-callout text-[var(--color-fg-muted)]">{candidate.tagline}</span>
                    <ArrowUpRight aria-hidden className="hidden size-5 md:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ClosingBand
          title="Want this running on your stack?"
          body={`A systems audit maps this against how your ${sector.label} operation actually works, and scopes it as a fixed piece of work.`}
          href="/#automation-audit"
          cta="Request a systems audit"
        />
      </article>
    </>
  );
}
