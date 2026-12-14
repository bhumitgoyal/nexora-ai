// Generate on-brand /work thumbnails in the "Newish" poster style: dark charcoal
// ground with an accent radial glow, an accent rounded-tile Lucide icon, the
// client wordmark, a subtitle, an accent underline, and a mono capability line.
// Renders 1600x900 webp into public/posters/<slug>.webp via sharp.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const ICON_DIR = "node_modules/lucide-react/dist/esm/icons";

// A Lucide icon's inner SVG markup (white stroke), read from its module's icon data.
async function lucideInner(name) {
  const { __iconData } = await import(`../${ICON_DIR}/${name}.mjs`);
  return __iconData.node.map(([tag, attrs]) => {
    const a = Object.entries(attrs)
      .filter(([k]) => k !== "key")
      .map(([k, v]) => `${k}="${v}"`)
      .join(" ");
    return `<${tag} ${a} />`;
  }).join("");
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Rough width-fit for the wordmark so long names don't overrun the card.
function fitSize(text, maxWidth, cap = 128, floor = 60, factor = 0.6) {
  const s = Math.floor(maxWidth / (text.length * factor));
  return Math.max(floor, Math.min(cap, s));
}

// Rasterize a real logo (SVG or PNG) to a transparent PNG data URI, fit in a box.
// Empty margins are trimmed; markWidth keeps only the left part of a wide lockup
// (in trimmed px), so the symbol fills the tile and the wordmark doesn't shrink it.
async function logoDataUri({ file, markWidth }, box = 640) {
  const isSvg = file.toLowerCase().endsWith(".svg");
  let src = isSvg ? file : await sharp(file).trim().png().toBuffer();
  if (markWidth) {
    const { height } = await sharp(src).metadata();
    src = await sharp(src).extract({ left: 0, top: 0, width: markWidth, height }).png().toBuffer();
  }
  const buf = await sharp(src, isSvg ? { density: 400 } : {})
    .resize({ width: box, height: box, fit: "inside", withoutEnlargement: false })
    .png()
    .toBuffer();
  return "data:image/png;base64," + buf.toString("base64");
}

// The brand-tile markup: an accent square with a white Lucide icon, OR a tile
// (white by default, or a brand colour for white-on-transparent logos) holding
// the client's real logo (contained with padding).
async function tile({ accent, icon, logo, tileBg = "#ffffff" }) {
  if (logo) {
    const p = 46; // padding inside the tile
    return `<rect x="150" y="300" width="300" height="300" rx="52" fill="${tileBg}"/>
  <image href="${logo}" x="${150 + p}" y="${300 + p}" width="${300 - 2 * p}" height="${300 - 2 * p}" preserveAspectRatio="xMidYMid meet"/>`;
  }
  const inner = await lucideInner(icon);
  return `<rect x="150" y="300" width="300" height="300" rx="52" fill="${accent}"/>
  <g transform="translate(300 450) scale(6.2) translate(-12 -12)" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
}

async function poster({ slug, name, subtitle, caps, accent, icon, logo, tileBg }) {
  const W = 1600, H = 900;
  const nameSize = fitSize(name, 1000, 128, 62);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="78%" cy="28%" r="62%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#141416"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${await tile({ accent, icon, logo, tileBg })}
  <text x="524" y="${subtitle ? 400 : 470}" font-family="Helvetica, Arial, sans-serif" font-size="${nameSize}" font-weight="700" fill="#ffffff" letter-spacing="-3">${esc(name)}</text>
  <text x="528" y="486" font-family="Helvetica, Arial, sans-serif" font-size="58" font-weight="700" fill="${accent}" letter-spacing="-1">${esc(subtitle)}</text>
  <rect x="530" y="524" width="150" height="7" fill="${accent}"/>
  <text x="528" y="590" font-family="Menlo, monospace" font-size="29" font-weight="400" fill="#9a9298" letter-spacing="2.5">${esc(caps)}</text>
</svg>`;
  return sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(`public/posters/${slug}.webp`);
}

// Real, approved client logos (sourced from each brand's official site / assets).
// accent = the brand's real colour; tileBg defaults to white, navy for the
// white-on-transparent VIT crest so it stays visible.
const SWG = { file: "scripts/logos/swg.webp", markWidth: 228, accent: "#1E63A8" };
const ADFACTORS = { file: "scripts/logos/adfactors-mark.svg", accent: "#E28F26", tileBg: "#E28F26" };
const LOGOS = {
  "southwest-gases-voice-concierge": SWG,
  "southwest-gases-erp": SWG,
  "southwest-gases-delivery-schedule": SWG,
  "swg-delivery-connector": SWG,
  "gohappy-club-member-assistant": { file: "scripts/logos/gohappy.png", accent: "#F26522" },
  "vitopia-campus-assistant": { file: "scripts/logos/vit.webp", markWidth: 586, accent: "#2D6CDF", tileBg: "#0A1B45" },
  "nuvero-outreach-engine": { file: "scripts/logos/nuvero.png", accent: "#C1121F" },
  "nuvero-automation-workflows": { file: "scripts/logos/nuvero.png", accent: "#C1121F" },
  "adfactors-pr-wire-booking": ADFACTORS,
  "client-health-dashboard": ADFACTORS,
  "figured-media-website": { file: "scripts/logos/figured.svg", accent: "#FF7DAA", tileBg: "#FF7DAA" },
};

const DEPLOYMENTS = [
  { slug: "southwest-gases-voice-concierge", name: "Southwest Gases", subtitle: "Voice Concierge", caps: "INBOUND  ·  OUTBOUND  ·  24/7", accent: "#E4572E", icon: "phone" },
  { slug: "southwest-gases-erp", name: "Southwest Gases", subtitle: "Order-to-Cash ERP", caps: "ORDERS  ·  DELIVERY  ·  INVOICING", accent: "#C1121F", icon: "receipt-text" },
  { slug: "southwest-gases-delivery-schedule", name: "Southwest Gases", subtitle: "Delivery Board", caps: "SCHEDULE  ·  DRIVERS  ·  REAL-TIME", accent: "#F2683C", icon: "truck" },
  { slug: "gohappy-club-member-assistant", name: "GoHappy Club", subtitle: "Member Assistant", caps: "WHATSAPP  ·  IN-APP  ·  MULTILINGUAL", accent: "#16A34A", icon: "heart-handshake" },
  { slug: "linkedin-lead-intelligence-engine", name: "Lead Engine", subtitle: "Lead Intelligence", caps: "SCRAPE  ·  ENRICH  ·  VERIFY", accent: "#2563EB", icon: "users" },
  { slug: "ai-marketing-campaign-orchestrator", name: "Marketrz", subtitle: "Campaign Orchestrator", caps: "COPY  ·  ASSETS  ·  A/B TESTS", accent: "#7C3AED", icon: "megaphone" },
  { slug: "adfactors-pr-wire-booking", name: "Adfactors PR", subtitle: "Wire Booking", caps: "178 RATE CARDS  ·  QUOTES  ·  ADMIN", accent: "#0E7C86", icon: "newspaper" },
  { slug: "nuvero-outreach-engine", name: "Nuvero AI", subtitle: "Outreach Engine", caps: "DISCOVER  ·  DRAFT  ·  APPROVE", accent: "#C1121F", icon: "send" },
  { slug: "meridian-realty-inbound-qualifier", name: "Meridian Realty", subtitle: "Inbound Qualifier", caps: "CHAT  ·  VOICE  ·  BOOKINGS", accent: "#0891B2", icon: "building-2" },
  { slug: "northwind-logistics-ops-copilot", name: "Northwind", subtitle: "Ops Copilot", caps: "SOPS  ·  SLACK  ·  CITATIONS", accent: "#EA580C", icon: "package" },
  { slug: "lumina-studios-content-engine", name: "Lumina Studios", subtitle: "Content Engine", caps: "DRAFT  ·  REPURPOSE  ·  SHIP", accent: "#DB2777", icon: "pen-tool" },
  { slug: "vitopia-campus-assistant", name: "VITopia", subtitle: "Campus Assistant", caps: "FFCS  ·  EXAMS  ·  HOSTEL", accent: "#0D9488", icon: "graduation-cap" },
  { slug: "swg-delivery-connector", name: "Southwest Gases", subtitle: "AI Connector (MCP)", caps: "READ-ONLY  ·  CHATGPT  ·  CLAUDE", accent: "#6366F1", icon: "plug" },
  { slug: "digital-protection-desk", name: "Protection Desk", subtitle: "Takedown Infrastructure", caps: "DETECT  ·  PROVE  ·  REPORT", accent: "#C1121F", icon: "shield-check" },
  { slug: "figured-media-website", name: "Figured Media", subtitle: "Web Presence", caps: "FILMS  ·  CREATORS  ·  ENQUIRIES", accent: "#C1121F", icon: "clapperboard" },
  { slug: "client-health-dashboard", name: "Adfactors PR", subtitle: "Client Health Dashboard", caps: "RENEWALS  ·  DUES  ·  AT-RISK", accent: "#0E7C86", icon: "chart-column" },
  { slug: "nuvero-automation-workflows", name: "Nuvero AI", subtitle: "Automation Workflows", caps: "CONTENT  ·  DISTRIBUTION  ·  FOLLOW-UPS", accent: "#DB2777", icon: "workflow" },
];

mkdirSync("public/posters", { recursive: true });
// `node scripts/make-posters.mjs <slug> ...` renders only those posters.
const only = process.argv.slice(2);
const targets = only.length ? DEPLOYMENTS.filter((d) => only.includes(d.slug)) : DEPLOYMENTS;
const res = await Promise.all(targets.map(async (d) => {
  const L = LOGOS[d.slug];
  const opts = L ? { ...d, accent: L.accent, tileBg: L.tileBg, logo: await logoDataUri(L) } : d;
  const i = await poster(opts);
  return `${d.slug}: ${i.width}x${i.height}${L ? "  [real logo]" : ""}`;
}));
res.forEach((r) => console.log("  " + r));
console.log(`done. ${res.length} posters written to public/posters/`);
