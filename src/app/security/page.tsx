import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ShieldCheck, Lock, Database, FileText, RefreshCw, Users } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingBand } from "@/components/shared/ClosingBand";

export const metadata: Metadata = pageMetadata({
  title: "Security & Data Ownership",
  description:
    "How Nuvero AI handles your data: encryption at rest and in transit, least-privilege access, compliance support, and full ownership of everything we build.",
  path: "/security",
});

const pillars = [
  {
    icon: Lock,
    title: "Encryption at every layer",
    body: "All data in transit is protected with TLS 1.2+. Data at rest is encrypted with AES-256. Credentials and secrets are stored in isolated vaults, never in source code or plain config files.",
  },
  {
    icon: Database,
    title: "You own the data, always",
    body: "Every database, vector store, and model fine-tune we build is provisioned in your cloud account or handed over at project close. We never retain copies of your operational data after engagement ends.",
  },
  {
    icon: ShieldCheck,
    title: "You own the code, always",
    body: "All source code, prompts, agent logic, and integration configs are committed to a repository you control from day one. No black-box SaaS dependency, no per-seat licence, no lock-in.",
  },
  {
    icon: Users,
    title: "Minimal access, explicit scope",
    body: "We request the narrowest API permissions needed for the task. Access is revoked or rotated at project handoff. We never ask for admin credentials when read-only will do.",
  },
  {
    icon: RefreshCw,
    title: "Human-in-the-loop checkpoints",
    body: "Every agent is built with a defined escalation path. When confidence is low or an action is irreversible, the system routes to a human. No autonomous action without an agreed approval boundary.",
  },
  {
    icon: FileText,
    title: "NDA & DPA available on request",
    body: "We sign mutual NDAs before scoping calls. For engagements handling PII, health data, or financial records, a Data Processing Agreement is included in the service contract at no extra cost.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        tone="ink"
        eyebrow="Security & data"
        lines={["Your data", "stays yours.", "Full stop."]}
        subtitle="We build AI systems that touch customer data, call recordings, and business operations. Here is exactly how we handle it. No marketing language, no vague assurances."
        aside={<ShieldCheck aria-hidden strokeWidth={0.75} className="mx-auto hidden size-72 text-[var(--color-fg)] lg:block xl:size-96" />}
      />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex flex-col gap-4 border-t-2 border-[var(--color-border)] py-8">
              <Icon aria-hidden strokeWidth={1.5} className="size-9 text-[var(--color-brand)]" />
              <h2 className="font-display text-title-3 font-bold">{title}</h2>
              <p className="text-callout leading-relaxed text-[var(--color-fg-muted)]">{body}</p>
            </div>
          ))}
        </div>

      </section>

      <section className="band-sand border-t-2 border-[var(--color-border)]">
        <div className="container-x section-y grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-title-2 font-bold">Your AI never trains on your data</h2>
            <p className="mt-4 text-body text-[var(--color-fg-muted)]">
              Models we deploy use API inference. Your data is never used to retrain or fine-tune
              any foundation model without your explicit written consent. If we do fine-tune a model
              for you, that model belongs to you.
            </p>
          </div>
          <div>
            <h2 className="font-display text-title-2 font-bold">Healthcare &amp; sensitive data</h2>
            <p className="mt-4 text-body text-[var(--color-fg-muted)]">
              We build automation for clinics, diagnostic centres, and health providers. Before any
              engagement involving patient data, we agree in writing on data handling scope, retention
              limits, and access controls. A BAA (Business Associate Agreement) is available for
              US-based clients requiring HIPAA documentation.
            </p>
          </div>
        </div>
      </section>

      <ClosingBand
        title="Have a specific compliance requirement?"
        body="We'll review it before scoping. NDA, DPA, and custom data agreements are standard, not add-ons."
        href="/contact"
        cta="Talk to us"
      >
        <span className="flex flex-wrap gap-x-6">
          <Link href="/privacy" className="inline-flex min-h-11 items-center text-callout underline underline-offset-4">Privacy policy</Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center text-callout underline underline-offset-4">Terms of service</Link>
        </span>
      </ClosingBand>
    </>
  );
}
