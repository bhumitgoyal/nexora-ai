"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useAmbientMotion, useReducedMotion } from "@/hooks/useMotionPreference";
import Image from "next/image";
import { VelocityMarquee } from "@/components/fx/VelocityMarquee";
import { GlowButton } from "@/components/shared/GlowButton";
import { Proof } from "@/components/work/Proof";
import { MaskReveal } from "@/components/shared/MaskReveal";
import { Reveal } from "@/components/shared/Reveal";
import { Stamp } from "@/components/shared/Stamp";
import { Scramble } from "@/components/fx/Scramble";
import { EASE, DURATION } from "@/lib/motion";
import { site } from "@/content/site";

const trustLogos: { name: string; logo?: string }[] = [
  { name: "Southwest Gases", logo: "/logos/swg.webp" },
  { name: "GoHappy Club", logo: "/logos/gohappy.webp" },
  { name: "Figured Media", logo: "/logos/figured.webp" },
  { name: "Adfactors PR", logo: "/logos/adfactors.webp" },
  { name: "Welders Supply USA" },
  { name: "Marketrz Agency" },
  { name: "CarBuddy Delhi" },
  { name: "Velocity Watches" },
  { name: "Lifestyle Projects" },
  { name: "The Health Factory" },
  { name: "Arch Design" },
  { name: "Arya Dining" },
];

const tickets = [
  { no: "047", job: "Lead follow-up" },
  { no: "112", job: "Cart recovery" },
  { no: "203", job: "Inbound calls" },
  { no: "318", job: "Morning reports" },
  { no: "426", job: "Invoice matching" },
  { no: "531", job: "Review replies" },
];

// Live outcome ticker — the first thing on the page is work being done,
// not a claim. Numbers tick like a meter, never rounded.
function LiveTicker() {
  const ambient = useAmbientMotion();
  const [calls, setCalls] = useState(214);

  useEffect(() => {
    if (!ambient) return;
    const iv = setInterval(
      () => setCalls((c) => c + (Math.random() < 0.6 ? 1 : 0)),
      4000
    );
    return () => clearInterval(iv);
  }, [ambient]);

  return (
    <div className="eyebrow inline-flex max-w-full items-center gap-2 border border-[var(--color-border)] bg-[var(--color-bg-elev)] px-4 py-2 text-[var(--color-fg-subtle)]">
      <span className="size-1.5 shrink-0 animate-pulse bg-[var(--color-brand)]" />
      <span className="truncate">
        Running now · calls answered today:{" "}
        <span className="font-bold tabular-nums text-[var(--color-fg)]">{calls}</span>
        <span className="hidden sm:inline">
          {" "}· hours returned this week:{" "}
          <span className="font-bold tabular-nums text-[var(--color-fg)]">31.5</span>
        </span>
      </span>
    </div>
  );
}

// A work order gets pulled, stamped AUTOMATED, and the next one slides in.
// Print-shop brutalism: this is Nuvero's version of a hero animation.
function JobTicket() {
  const ambient = useAmbientMotion();
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    if (!ambient) {
      setStamped(true);
      return;
    }
    setStamped(false);
    const stampTimer = setTimeout(() => setStamped(true), 900);
    const nextTimer = setTimeout(() => setIndex((i) => (i + 1) % tickets.length), 2600);
    return () => {
      clearTimeout(stampTimer);
      clearTimeout(nextTimer);
    };
  }, [index, ambient]);

  const ticket = tickets[index];

  return (
    <div className="sheet relative h-14 w-full">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={ticket.no}
          initial={prefersReduced ? { opacity: 0 } : { x: 44, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { x: -44, opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE }}
          className="absolute inset-0 flex items-center justify-between gap-3 border-[1.5px] border-dashed border-[var(--color-border)] bg-[var(--color-bg-elev)] px-4"
        >
          <span className="eyebrow flex min-w-0 items-baseline gap-3 text-[var(--color-fg)]">
            <span className="shrink-0 text-[var(--color-fg-subtle)]">Nº {ticket.no}</span>
            <Scramble text={ticket.job} className="truncate" />
          </span>
          <span className="relative flex h-7 w-[104px] shrink-0 items-center justify-center">
            <AnimatePresence>
              {stamped && (
                <Stamp key={ticket.no} rotate={-3} className="absolute inset-0">
                  Automated
                </Stamp>
              )}
            </AnimatePresence>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Real screens off the press, laid in a row that slides sideways as you scroll.
const STRIP = [
  { shot: { src: "/shots/figured-home.webp", alt: "Figured Media home page" }, rotate: -3, label: "Figured Media · live site" },
  { shot: { src: "/demos/swg-erp.webp", alt: "Gas distributor operations dashboard on sample data" }, rotate: 2, label: "Southwest Gases · sample data" },
  { shot: { src: "/shots/figured-home-phone.webp", alt: "Figured Media home page on a phone", phone: true }, rotate: -4 },
  { shot: { src: "/demos/nuvero-outreach.webp", alt: "Nuvero outreach engine dashboard on sample data" }, rotate: 3, label: "Nuvero, in-house · sample data" },
  { shot: { src: "/demos/swg-delivery.webp", alt: "Weekly delivery board on sample data" }, rotate: -2, label: "Southwest Gases · sample data" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const stripX = useTransform(scrollYProgress, [0, 1], ["0%", "-32%"]);

  // Everything above the fold reveals with CSS from first paint (Reveal/MaskReveal
  // `priority`): the headline is the LCP element and must never wait for JS.
  return (
    <section ref={sectionRef} className="band-ink relative isolate overflow-hidden">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-20" />

      <div className="container-x pt-8 md:pt-10">
        <Reveal priority className="max-w-full">
          <LiveTicker />
        </Reveal>

        <h1 className="mt-6 font-display text-display font-bold leading-[1.12]!">
          {/* overprinted: the two words that matter, knocked out of a red block */}
          <MaskReveal priority delay={0.08}>
            The{" "}
            <span className="box-decoration-clone bg-[var(--color-brand)] px-[0.12em] pb-[0.04em] text-white md:inline-block">AI infrastructure</span>
          </MaskReveal>{" "}
          <MaskReveal priority delay={0.19}>your business runs on.</MaskReveal>
        </h1>

        <div className="mt-7 grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1fr_auto]">
          {/* The largest text on a phone: painted straight away, never faded in. */}
          <div>
            <p className="max-w-xl text-pretty text-lead text-[var(--color-fg-muted)]">
              Agents trained on how your company works. Customers answered in
              60 seconds. 30+ hours a week back to your team.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <GlowButton href="/contact" size="lg" withArrow>{site.cta.primary}</GlowButton>
              <GlowButton href="/work" size="lg" variant="outline">{site.cta.secondary}</GlowButton>
            </div>
            <p className="mt-4 text-callout text-[var(--color-fg-muted)]">
              30-min call · you own the code · your data stays in your stack
            </p>
          </div>
          <Reveal priority delay={0.3} className="w-full lg:w-[380px]">
            <JobTicket />
          </Reveal>
        </div>
      </div>

      <motion.div
        style={{ x: prefersReduced ? 0 : stripX }}
        className="mt-12 flex w-max items-center gap-6 pb-14 pl-6 md:mt-10 md:gap-10 md:pb-20 md:pl-10"
      >
        {STRIP.map(({ shot, rotate, label }, i) => (
          <Proof
            key={shot.src}
            shot={shot}
            rotate={rotate}
            label={label}
            priority={i < 2}
            sizes={shot.phone ? "(min-width: 768px) 14vw, 30vw" : "(min-width: 768px) 36vw, 74vw"}
            className={shot.phone ? "w-[30vw] shrink-0 md:w-[14vw]" : "w-[74vw] shrink-0 md:w-[36vw]"}
          />
        ))}
      </motion.div>

      <div className="sheet border-t-2 border-[var(--ink)] py-5">
        <h2 className="sr-only">Businesses running on Nuvero infrastructure</h2>
        <VelocityMarquee baseVelocity={-1.6}>
          {trustLogos.map((client) => (
            <span key={client.name} className="flex items-center gap-5">
              <span className="flex items-center gap-3 whitespace-nowrap font-display text-title-3 font-bold">
                {client.logo ? <Image src={client.logo} alt="" width={36} height={36} className="size-9 border-2 border-[var(--color-border)]" /> : null}
                {client.name}
              </span>
              <span aria-hidden className="size-2 shrink-0 bg-[var(--color-brand)]" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
