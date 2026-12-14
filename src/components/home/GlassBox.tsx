import {
  KeyRound,
  Server,
  ScrollText,
  UserCheck,
  Lock,
  FileSignature,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";

type Plate = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const PLATES: Plate[] = [
  {
    icon: KeyRound,
    title: "You own everything",
    body: "Code, prompts, data, models. No lock-in.",
  },
  {
    icon: Server,
    title: "Your data never leaves your stack",
    body: "Deployed inside your own cloud.",
  },
  {
    icon: ScrollText,
    title: "Every action logged",
    body: "Every call and decision, timestamped.",
  },
  {
    icon: UserCheck,
    title: "Humans stay in the loop",
    body: "High-stakes actions wait for your sign-off.",
  },
  {
    icon: Lock,
    title: "Encrypted end to end",
    body: "In transit and at rest. Least-privilege access.",
  },
  {
    icon: FileSignature,
    title: "DPA & NDA on request",
    body: "Signed before kickoff, if you need it.",
  },
];

// Trust as an outcome: black-box AI asks for faith - the layer shows its work.
export function GlassBox() {
  return (
    <section id="security" className="relative scroll-mt-24 border-t border-[var(--color-border)] section-y">
      <div className="container-x">
        <SectionHeader
          align="left"
          big
          eyebrow="Glass box, not black box"
          title="Infrastructure you can read."
          subtitle="Every decision inspectable. Every outcome auditable. All of it yours."
        />

        <div className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {PLATES.map((plate, i) => {
            const Icon = plate.icon;
            return (
              <Reveal key={plate.title} delay={i * 0.05} className="h-full">
                <div className="flex h-full flex-col gap-3 border-t-2 border-[var(--color-border)] py-7">
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden strokeWidth={1.5} className="size-9 text-[var(--color-brand)]" />
                    <span className="eyebrow text-[var(--color-fg-muted)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-title-3 font-bold">
                    {plate.title}
                  </h3>
                  <p className="text-callout leading-relaxed text-[var(--color-fg-muted)]">
                    {plate.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="eyebrow mt-4 text-[var(--color-fg-muted)]">
            Questions on data handling? Ask before kickoff and we&apos;ll put it in writing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
