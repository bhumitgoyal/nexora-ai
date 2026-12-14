import type { Metadata } from "next";
import { SystemsCatalogJsonLd } from "@/components/seo/schemas";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingBand } from "@/components/shared/ClosingBand";
import { SystemEntry } from "@/components/services/SystemEntry";
import { SystemIndex } from "@/components/services/SystemIndex";
import type { Tone } from "@/lib/tones";

export const metadata: Metadata = pageMetadata({
  title: "AI Systems: Voice, Chat, Workflows & Knowledge",
  description:
    "The systems Nuvero composes your AI infrastructure from: voice agents, conversational AI, workflow orchestration, lead engines and knowledge layers you own.",
  path: "/services",
});

// Systems shown with a real screen get a colour; everything else is plain paper.
const ENTRY_TONE: Record<string, Tone> = {
  "custom-ai-workflows": "ink",
  "custom-operations-systems": "sand",
  "ai-lead-generation": "red",
  "knowledge-management-rag": "ink",
};

export default function ServicesPage() {
  return (
    <>
      <SystemsCatalogJsonLd />
      <PageHero
        tone="sand"
        eyebrow="The systems"
        size="title"
        back={{ href: "/what-we-offer", label: "Back to infrastructure" }}
        lines={["The building blocks", "of your AI", "infrastructure."]}
        subtitle="These are the systems we compose your intelligence layer from, each custom-built into your stack, trained on how your company works, and instrumented for measurable impact."
        aside={<SystemIndex />}
      />

      {services.map((service, i) => (
        <SystemEntry
          key={service.slug}
          service={service}
          no={`SYS-${String(i + 1).padStart(2, "0")}`}
          tone={ENTRY_TONE[service.slug] ?? "paper"}
          flip={service.slug === "custom-operations-systems" || service.slug === "knowledge-management-rag"}
        />
      ))}

      <ClosingBand
        title="None of these is quite your problem?"
        body="Have a workflow, bottleneck, or internal process that doesn't fit a standard system? We engineer custom AI agents tailored to your exact stack and operations."
        href="/contact"
        cta={site.cta.primary}
      />
    </>
  );
}
