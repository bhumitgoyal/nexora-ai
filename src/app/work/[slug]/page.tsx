import type { Metadata } from "next";
import { pageMetadata, fitDescription, deploymentTitle } from "@/lib/seo";
import { CaseStudyJsonLd } from "@/components/seo/schemas";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, MonitorPlay, KeyRound, Coins } from "lucide-react";
import { getDeployments } from "@/lib/deployments";
import { caseStudies as curatedStudies } from "@/content/caseStudies";
import { workVisuals } from "@/content/workVisuals";
import { Proof } from "@/components/work/Proof";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBanner } from "@/components/home/CtaBanner";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Pre-render all known case studies at build time for instant (<30ms) edge delivery.
// dynamicParams defaults to true, so newly added outreach feed deployments still
// render dynamically on first request and cache via ISR.
export async function generateStaticParams() {
  return curatedStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const deployments = await getDeployments();
  const study = deployments.find((c) => c.slug === slug);
  if (!study) return { robots: { index: false, follow: true } };
  return pageMetadata({
    title: deploymentTitle(study.slug, study.client),
    description: fitDescription(
      study.summary,
      `An AI system deployed by Nuvero for ${study.industry}, with the metrics it moved.`,
    ),
    path: `/work/${slug}`,
    type: "article",
    image: { url: `/work/${slug}/opengraph-image`, alt: `${study.client}: ${study.title}` },
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudies = await getDeployments();
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(idx + 1) % caseStudies.length];

  // Demo fields: prefer the feed row, fall back to local content by slug.
  const local = curatedStudies.find((c) => c.slug === slug);
  const demoUrl = study.demoUrl ?? local?.demoUrl;
  const snapshot = study.snapshot ?? local?.snapshot;
  const passcode = study.demoPasscode ?? local?.demoPasscode ?? "nuvero.space";
  const runningCost = study.runningCost ?? local?.runningCost;
  const demoDisplayUrl = demoUrl ? demoUrl.split("?")[0] : "";
  const { logo, shots = [], siteUrl } = workVisuals[study.slug] ?? {};
  const desk = shots.find((s) => !s.phone);
  const phone = shots.find((s) => s.phone);
  const moreShots = shots.filter((s) => s !== desk && s !== phone);

  return (
    <>
      <CaseStudyJsonLd study={study} />
      {/* Full-bleed ink sheet: the claim on the left, the real screen (or the poster) on the right. */}
      <section className="relative overflow-hidden border-b-2 border-[var(--color-border)] bg-[var(--color-fg)] text-[var(--color-on-ink)]">
        <div className="container-x pt-4 md:pt-6">
          <Breadcrumb>
            <BreadcrumbList className="text-xs text-[var(--color-on-ink-muted)]">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" className="inline-flex min-h-11 items-center hover:text-[var(--color-on-ink)]">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/work" className="inline-flex min-h-11 items-center hover:text-[var(--color-on-ink)]">Deployments</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[var(--color-on-ink)]">{study.client}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="container-x grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Reveal priority>
              <div className="flex items-center gap-4">
                {logo ? <Image src={logo} alt="" width={64} height={64} className="size-14 border-2 border-[var(--color-on-ink)] md:size-16" /> : null}
                <div className="flex flex-col gap-1.5">
                  <span className="font-display text-title-3 font-semibold">{study.client}</span>
                  <span className="eyebrow text-[var(--color-on-ink-muted)]">{study.industry} · {study.duration} · {study.year}</span>
                </div>
              </div>
            </Reveal>
            <Reveal priority delay={0.08}>
              <h1 className="text-pretty font-display text-title-2 font-semibold">{study.title}</h1>
            </Reveal>
            <Reveal priority delay={0.14}>
              <p className="text-pretty text-lead text-[var(--color-on-ink-muted)]">{study.summary}</p>
            </Reveal>
            {siteUrl ? (
              <Reveal priority delay={0.2}>
                <a
                  href={siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-fit items-center gap-2 border-2 border-[var(--color-brand)] bg-[var(--color-brand)] px-6 text-callout font-semibold text-white transition-colors hover:bg-[var(--color-brand-strong)]"
                >
                  Visit {siteUrl.replace("https://", "")} <ArrowRight aria-hidden className="size-4" />
                </a>
              </Reveal>
            ) : null}
            {demoUrl ? (
              <Reveal priority delay={0.2}>
                <div className="flex flex-col gap-2">
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press group inline-flex min-h-12 w-fit items-center gap-2 border-2 border-[var(--color-brand)] bg-[var(--color-brand)] px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-hard-sm)] transition-colors hover:border-[var(--color-brand-strong)] hover:bg-[var(--color-brand-strong)]"
                  >
                    <MonitorPlay className="size-4" />
                    Open the live demo
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                  <span className="eyebrow text-[var(--color-on-ink-muted)]">
                    Passcode <span className="text-[var(--color-on-ink)]">{passcode}</span> · runs on sample data
                  </span>
                </div>
              </Reveal>
            ) : null}
          </div>

          <ViewTransition name={`work-poster-${study.slug}`}>
            <div className="relative lg:-mr-16">
              {desk ? (
                <div className={phone ? "pb-10 md:pb-14" : undefined}>
                  <Proof shot={desk} label={siteUrl ? "Live site" : "Sample data"} rotate={2} drift={14} priority />
                  {phone ? <Proof shot={phone} rotate={-5} drift={30} priority sizes="(min-width: 1024px) 13vw, 28vw" className="absolute -bottom-2 left-[-2%] w-[27%] lg:-left-8" /> : null}
                </div>
              ) : study.image ? (
                <Proof shot={{ src: study.image, alt: `${study.client} poster` }} rotate={2} drift={14} priority />
              ) : null}
            </div>
          </ViewTransition>
        </div>
      </section>

      {/* The numbers, straight after the claim. */}
      <section aria-label="Results" className="border-b-2 border-[var(--color-border)] bg-[var(--color-brand)] text-white">
        <dl className="container-x grid grid-cols-1 divide-y-2 divide-white/30 md:grid-cols-3 md:divide-x-2 md:divide-y-0">
          {study.results.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.06} className="flex flex-col-reverse justify-end gap-2 py-7 md:px-8 md:py-10 md:first:pl-0">
              <dt className="text-callout text-white">{r.label}</dt>
              <dd className="font-display text-title-1 font-bold [overflow-wrap:anywhere]">{r.metric}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {moreShots.length ? (
        <section aria-label="More screens" className="container-x section-y pb-0">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            {moreShots.map((s, i) => (
              <Proof key={s.src} shot={s} label={`Proof ${String(i + 2).padStart(2, "0")}`} rotate={i % 2 ? 1.5 : -1.5} drift={i % 2 ? 24 : 8} sizes="(min-width: 768px) 50vw, 100vw" className={i % 2 ? "md:mt-16" : undefined} />
            ))}
          </div>
        </section>
      ) : null}

      {demoUrl ? (
        <section className="container-x pt-16 md:pt-24">
          <Reveal>
            <div className="border-2 border-[var(--color-border)] bg-[var(--color-bg-elev)] shadow-[6px_6px_0_var(--color-brand)]">
              <div className={desk ? "grid grid-cols-1" : "grid grid-cols-1 lg:grid-cols-2"}>
                {/* the hero already shows the screen when there is one */}
                {snapshot && !desk ? (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden border-b-2 border-[var(--color-border)] lg:border-b-0 lg:border-r-2"
                  >
                    <Image
                      src={snapshot}
                      alt={`${study.client} live demo screenshot`}
                      width={1920}
                      height={1080}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      priority
                    />
                  </a>
                ) : null}

                <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
                  <div className="flex flex-col gap-4">
                    <span className="eyebrow inline-flex items-center gap-2 text-[var(--color-fg)]">
                      <span className="size-1.5 animate-pulse bg-[var(--color-brand)]" />
                      Live demo · sample data only
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--color-fg-muted)]">
                      Open the running system and try it yourself. It runs on scrubbed sample
                      data behind a passcode, so nothing here is a real customer record.
                    </p>
                    {runningCost ? (
                      <span className="eyebrow inline-flex w-fit items-center gap-1.5 border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[var(--color-fg-muted)]">
                        <Coins className="size-3.5" /> Approx. running cost {runningCost}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-3">
                    <a
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press group inline-flex min-h-12 w-fit items-center gap-2 border-2 border-[var(--color-brand)] bg-[var(--color-brand)] px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-hard-sm)] transition-colors hover:border-[var(--color-brand-strong)] hover:bg-[var(--color-brand-strong)]"
                    >
                      <MonitorPlay className="size-4" />
                      Open the live demo
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </a>
                    <span className="eyebrow inline-flex items-center gap-2 text-[var(--color-fg-muted)]">
                      <KeyRound className="size-4 text-[var(--color-brand)]" />
                      Passcode <span className="font-semibold text-[var(--color-fg)]">{passcode}</span>
                    </span>
                    {demoDisplayUrl ? (
                      <span className="max-w-full truncate font-mono text-[11px] text-[var(--color-fg-subtle)]">
                        {demoDisplayUrl.replace("https://", "")}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      ) : null}

      <section className="container-x py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="flex flex-col gap-3">
            <span className="eyebrow text-[var(--color-accent-ink)]">
              The challenge
            </span>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              What we were up against
            </h2>
          </div>
          <Reveal>
            <p className="text-pretty text-base leading-relaxed text-[var(--color-fg)] md:text-lg">
              {study.challenge}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-brand-strong)]">
              Our approach
            </span>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              How we built it
            </h2>
          </div>
          <ul className="flex flex-col gap-4">
            {study.approach.map((a, i) => (
              <Reveal key={a} delay={i * 0.06}>
                <li className="flex items-start gap-4 card-surface p-5">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center border-2 border-[var(--color-brand)] bg-[var(--color-brand)] font-mono text-xs font-semibold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--color-fg)] md:text-base">
                    {a}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="flex flex-col gap-3">
            <span className="eyebrow text-[var(--color-accent-ink)]">
              The solution
            </span>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              What we shipped
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-3">
            {study.solution.map((s, i) => (
              <Reveal key={s} delay={i * 0.06}>
                <li className="flex items-start gap-3 border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-5 text-sm leading-relaxed text-[var(--color-fg)] md:text-base">
                  <span className="mt-1.5 size-1.5 shrink-0 bg-[var(--color-brand)]" />
                  {s}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <Reveal>
          <div className="flex flex-col gap-5 card-surface p-7 md:p-10">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-fg-muted)]">
              Tech stack
            </span>
            <div className="flex flex-wrap gap-2">
              {study.tech.map((t) => (
                <span
                  key={t}
                  className="border border-[var(--color-border)] bg-[var(--color-bg-elev)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href={`/work/${prev.slug}`}
            className="group flex items-center justify-between gap-4 card-surface p-6"
          >
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
                Previous
              </span>
              <span className="font-display text-base font-semibold tracking-tight md:text-lg">
                {prev.client}
              </span>
            </div>
            <ArrowLeft className="size-5 text-[var(--color-fg-muted)] transition group-hover:-translate-x-0.5 group-hover:text-[var(--color-fg)]" />
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group flex items-center justify-between gap-4 card-surface p-6 text-right"
          >
            <ArrowRight className="size-5 order-2 text-[var(--color-fg-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-fg)]" />
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
                Next
              </span>
              <span className="font-display text-base font-semibold tracking-tight md:text-lg">
                {next.client}
              </span>
            </div>
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
