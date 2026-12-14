import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { site } from "@/content/site";
import { MaskReveal } from "@/components/shared/MaskReveal";
import { Reveal } from "@/components/shared/Reveal";
import { ContactForm } from "@/components/shared/ContactForm";
import { SocialLinks } from "@/components/shared/SocialLinks";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Book a 30-Minute Scoping Call",
  description:
    "Tell us the workflow you want automated. In a 30-minute call we scope the AI system, estimate the hours it saves and tell you honestly if it is the right fit.",
  path: "/contact",
});

const channels = [
  {
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    icon: Mail,
  },
  {
    label: "Call",
    value: site.contact.phone,
    href: `tel:${site.contact.phoneRaw}`,
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: "Message us directly",
    href: `https://wa.me/${site.contact.whatsapp.replace(/[^0-9]/g, "")}`,
    icon: MessageCircle,
  },
];


export default function ContactPage() {
  return (
    <>
      <section id="book" className="band-ink relative isolate overflow-clip">
        <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-20" />
        <div className="container-x grid grid-cols-1 gap-12 py-12 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-col gap-6">
              <p className="eyebrow flex items-center gap-2 text-[var(--color-fg)]">
                <span aria-hidden className="size-2 bg-[var(--color-brand)]" />
                Booking discovery calls
              </p>
              <h1 className="font-display text-display font-bold leading-[1.12]!">
                <MaskReveal priority delay={0.05}>Open a</MaskReveal>{" "}
                <MaskReveal priority delay={0.11}>work order.</MaskReveal>
              </h1>
              <p className="max-w-lg text-pretty text-lead text-[var(--color-fg-muted)]">
                Tell us about the workflow you want AI to own. We&apos;ll reply within one
                business day with a no-fluff perspective on whether and how we can help.
              </p>
            </div>
            <div className="hidden lg:block">
              <Channels />
            </div>
          </div>

          <Reveal priority delay={0.1}>
            <div className="sheet border-2 border-[var(--color-border)] p-6 shadow-[8px_8px_0_var(--color-brand)] md:p-10">
              <div className="mb-7 flex flex-col gap-1">
                <h2 className="font-display text-title-3 font-bold">Tell us about your project</h2>
                <p className="text-callout text-[var(--color-fg-muted)]">
                  The more context, the sharper the first reply.
                </p>
              </div>
              <ContactForm />
            </div>
          </Reveal>

          <div className="lg:hidden">
            <Channels />
          </div>
        </div>
      </section>
    </>
  );
}

function Channels() {
  return (
    <div className="flex flex-col gap-8">
      <ul className="border-t-2 border-[var(--color-border)]" aria-label="Reach us directly">
        {channels.map((c) => {
          const Icon = c.icon;
          return (
            <li key={c.label} className="border-b border-[var(--color-fg)]/30">
              <a
                href={c.href}
                target={c.label === "WhatsApp" ? "_blank" : undefined}
                rel={c.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                className="group flex min-h-14 items-center gap-4"
              >
                <Icon aria-hidden className="size-5 shrink-0" />
                <span className="eyebrow sr-only shrink-0 text-[var(--color-fg-muted)] min-[360px]:not-sr-only min-[360px]:w-20">{c.label}</span>
                <span className="text-body font-semibold underline-offset-4 group-hover:underline">{c.value}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <ul className="flex flex-col gap-2 text-callout text-[var(--color-fg-muted)]">
        <li className="flex items-center gap-3"><MapPin aria-hidden className="size-4" /> {site.founder.location}</li>
        <li className="flex items-center gap-3"><Clock aria-hidden className="size-4" /> Replies within 1 business day</li>
      </ul>
      <SocialLinks />
    </div>
  );
}
