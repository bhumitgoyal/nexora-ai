// Pictures for /work, keyed by deployment slug. Kept apart from caseStudies.ts
// because the outreach feed owns the copy but has no fields for these.
export type Shot = { src: string; alt: string; phone?: boolean; portrait?: boolean };
export type WorkVisual = { logo?: string; shots?: Shot[]; siteUrl?: string };

const SWG = "/logos/swg.webp";
const NUVERO = "/logos/nuvero.webp";
const ADFACTORS = "/logos/adfactors.webp";

export const workVisuals: Record<string, WorkVisual> = {
  "figured-media-website": {
    logo: "/logos/figured.webp",
    siteUrl: "https://figuredmedia.in",
    shots: [
      { src: "/shots/figured-home.webp", alt: "Figured Media home page with a pink hero and a campaign film" },
      { src: "/shots/figured-home-phone.webp", alt: "Figured Media home page on a phone", phone: true },
      { src: "/shots/figured-solutions.webp", alt: "Figured Media solutions page" },
      { src: "/shots/figured-work.webp", alt: "Figured Media work page listing client campaigns" },
    ],
  },
  "southwest-gases-erp": {
    logo: SWG,
    shots: [{ src: "/demos/swg-erp.webp", alt: "Southwest Gases operations dashboard on sample data" }],
  },
  "southwest-gases-delivery-schedule": {
    logo: SWG,
    shots: [{ src: "/demos/swg-delivery.webp", alt: "Southwest Gases weekly delivery board on sample data" }],
  },
  "swg-delivery-connector": {
    logo: SWG,
    shots: [{ src: "/demos/swg-mcp.webp", alt: "Southwest Gases delivery connector demo page" }],
  },
  "southwest-gases-voice-concierge": { logo: SWG },
  "nuvero-outreach-engine": {
    logo: NUVERO,
    shots: [{ src: "/demos/nuvero-outreach.webp", alt: "Nuvero outreach engine dashboard on sample data" }],
  },
  "nuvero-automation-workflows": {
    logo: NUVERO,
    shots: [{ src: "/demos/n8n.webp", alt: "Nuvero automation workflow viewer" }],
  },
  "gohappy-club-member-assistant": { logo: "/logos/gohappy.webp" },
  "vitopia-campus-assistant": { logo: "/logos/vit.webp" },
  "newish-brand-portal": { logo: "/logos/newish.webp" },
  "adfactors-pr-wire-booking": { logo: ADFACTORS },
  "client-health-dashboard": { logo: ADFACTORS },
};

// Which live deployment stands behind each system on /services. Systems with no
// deployment to point at are left out rather than illustrated with a stand-in.
export const systemProof: Record<string, { slug: string; client: string }> = {
  "custom-ai-workflows": { slug: "nuvero-automation-workflows", client: "Nuvero, in-house" },
  "custom-operations-systems": { slug: "southwest-gases-erp", client: "Southwest Gases" },
  "ai-voice-agents": { slug: "southwest-gases-voice-concierge", client: "Southwest Gases" },
  "conversational-ai-chatbots": { slug: "gohappy-club-member-assistant", client: "GoHappy Club" },
  "ai-lead-generation": { slug: "nuvero-outreach-engine", client: "Nuvero, in-house" },
  "knowledge-management-rag": { slug: "swg-delivery-connector", client: "Southwest Gases" },
};
