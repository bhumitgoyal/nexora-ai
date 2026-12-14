"use client";

import { ClipboardCheck, ShieldCheck, Lock } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";

const controls = [
  {
    ticket: "GOV-01",
    icon: ClipboardCheck,
    title: "Deployment Audits",
    body: "Signed off against a checklist, before and after launch.",
    checks: ["Access scope reviewed", "Failure modes mapped", "Escalation path defined"],
  },
  {
    ticket: "GOV-02",
    icon: ShieldCheck,
    title: "Agent Integrity Monitoring",
    body: "Watched live. A human is alerted the moment confidence drops.",
    checks: ["Drift + hallucination checks", "Confidence thresholds", "Human alerted on breach"],
  },
  {
    ticket: "GOV-03",
    icon: Lock,
    title: "Infrastructure Hardening",
    body: "Least privilege, vaulted secrets, encrypted everywhere.",
    checks: ["Least-privilege keys", "Secrets vaulted", "Full audit trail"],
  },
];

export function Governance() {
  return (
    <section className="band-red section-y border-t-2 border-[var(--ink)]">
      <div className="container-x">
        <SectionHeader
          align="left"
          big
          eyebrow="Inspection & compliance"
          title="Governance built into every deployment."
          subtitle="Every system ships with these controls. Not as an add-on."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {controls.map((c, i) => (
            <Reveal key={c.ticket} delay={i * 0.08}>
              <div className="sheet flex h-full flex-col border-2 border-[var(--color-border)] shadow-[var(--shadow-hard-lg)]">
                <div className="flex items-center justify-between border-b-2 border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5">
                  <span className="eyebrow text-[var(--color-fg)]">
                    Ticket {c.ticket}
                  </span>
                  <c.icon className="size-4 text-[var(--color-brand)]" strokeWidth={2} />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--color-fg)]">
                    {c.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-fg-muted)]">{c.body}</p>
                  <ul className="mt-auto flex flex-col gap-2 border-t border-[var(--color-border)] pt-4">
                    {c.checks.map((check) => (
                      <li
                        key={check}
                        className="eyebrow flex items-center gap-2 text-[var(--color-fg-muted)]"
                      >
                        <ShieldCheck className="size-3.5 shrink-0 text-[var(--color-brand)]" strokeWidth={2} />
                        {check}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
