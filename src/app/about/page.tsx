import type { Metadata } from "next";
import { AboutPageJsonLd } from "@/components/seo/schemas";
import { pageMetadata } from "@/lib/seo";
import { Mail, Phone } from "lucide-react";
import { Linkedin, Github, Instagram } from "@/components/shared/brand-icons";
import { site } from "@/content/site";
import { principles, aboutStats } from "@/content/techStack";
import { Reveal } from "@/components/shared/Reveal";
import { PageHero } from "@/components/shared/PageHero";
import { Proof } from "@/components/work/Proof";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CountUp } from "@/components/shared/CountUp";
import { GlowButton } from "@/components/shared/GlowButton";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = pageMetadata({
  title: "About the Team & Founder Bhumit Goyal",
  description:
    "Nuvero AI is led by founder Bhumit Goyal. We build the AI infrastructure businesses run on: agentic systems across 11 industries, in your stack, owned by you.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutPageJsonLd />
      <PageHero
        tone="red"
        eyebrow="About Nuvero"
        size="title"
        lines={["We build the", "AI infrastructure", "businesses run on."]}
        subtitle="Nuvero AI was founded on a simple belief: businesses don't need another AI product or another vendor. They need an intelligence layer underneath their operations: agents that know the work, systems that run it, and a small senior team that builds that layer end-to-end. That's what we do."
        aside={
          <div className="relative mx-auto w-full max-w-sm pb-16 lg:max-w-md">
            <Proof
              shot={{ src: "/bhumit.webp", alt: "Bhumit Goyal, founder of Nuvero AI", portrait: true }}
              label={`${site.founder.name} · Founder, Principal AI Engineer`}
              rotate={2.5}
              drift={18}
              priority
              sizes="(min-width: 1024px) 30vw, 85vw"
            />
            <div className="sheet absolute -bottom-2 left-0 flex items-center gap-2 border-2 border-[var(--color-border)] p-2 md:-left-8">
              <SocialPill href={site.socials.linkedin} label="LinkedIn">
                <Linkedin className="size-4" />
              </SocialPill>
              <SocialPill href={site.socials.github} label="GitHub">
                <Github className="size-4" />
              </SocialPill>
              <SocialPill href={site.socials.instagram} label="Instagram">
                <Instagram className="size-4" />
              </SocialPill>
            </div>
          </div>
        }
      >
        <GlowButton href="/contact" variant="inverse" withArrow>
          Work with us
        </GlowButton>
        <GlowButton href="/work" variant="outline">
          See the work
        </GlowButton>
      </PageHero>

      {/* the numbers, straight under the claim */}
      <section aria-label="Nuvero in numbers" className="band-ink">
        <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4 md:py-16">
          {aboutStats.map((s) => {
            const numericMatch = s.metric.match(/[\d.]+/);
            const numeric = numericMatch ? parseFloat(numericMatch[0]) : 0;
            const suffix = s.metric.replace(/[\d.]+/, "");
            return (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t-2 border-[var(--color-border)] pt-4">
                <dt className="text-callout text-[var(--color-fg-muted)]">{s.label}</dt>
                <dd className="font-display text-title-1 font-bold">
                  <CountUp value={numeric} suffix={suffix} decimals={s.metric.includes(".") ? 1 : 0} />
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="section-y container-x ">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <SectionHeader
            eyebrow="Founder note"
            title="Hi, I'm Bhumit."
            align="left"
            className="max-w-md"
          />
          <Reveal>
            <div className="flex flex-col gap-5 text-base leading-relaxed text-[var(--color-fg)] md:text-lg">
              <p>
                {site.founder.bio}
              </p>
              <p className="text-[var(--color-fg-muted)]">
                Over the last few years I've shipped voice agents that field every inbound
                call, WhatsApp copilots that remember every member, lead-gen pipelines that
                deliver verified prospects for cents, and end-to-end marketing systems that
                cut campaign setup from a week to an afternoon. The common thread? AI
                integrated into real workflows, owned by the business, and instrumented
                to move a number.
              </p>
              <p className="text-[var(--color-fg-muted)]">
                I work closely with a small bench of senior engineers and designers. We
                deliberately stay small so every project gets senior attention and we
                ship faster because of it.
              </p>
              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex items-center gap-2 border-[1.5px] border-[var(--color-border)] min-h-11 bg-[var(--color-bg-elev)] px-4 py-2 text-sm text-[var(--color-fg)] transition-colors hover:border-[var(--color-brand)]"
                >
                  <Mail className="size-4 text-[var(--color-accent-ink)]" />
                  {site.contact.email}
                </a>
                <a
                  href={`tel:${site.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2 border-[1.5px] border-[var(--color-border)] min-h-11 bg-[var(--color-bg-elev)] px-4 py-2 text-sm text-[var(--color-fg)] transition-colors hover:border-[var(--color-brand)]"
                >
                  <Phone className="size-4 text-[var(--color-accent-ink)]" />
                  {site.contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band-sand border-t-2 border-[var(--color-border)]">
        <div className="container-x section-y">
          <SectionHeader align="left" eyebrow="What we believe" title="Four principles that shape every engagement." />
          <ol className="mt-12 border-t-2 border-[var(--color-border)]">
            {principles.map((p, i) => (
              <li key={p.title} className="border-b-2 border-[var(--color-border)]">
                <Reveal>
                  <div className="grid items-baseline gap-x-10 gap-y-2 py-7 md:grid-cols-[4rem_1fr_1fr] md:py-9">
                    <span className="eyebrow font-bold">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-display text-title-2 font-bold">{p.title}</h3>
                    <p className="text-body text-[var(--color-fg-muted)]">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

function SocialPill({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-11 items-center justify-center border-[1.5px] border-[var(--color-border)] text-[var(--color-fg-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
    >
      {children}
    </a>
  );
}
