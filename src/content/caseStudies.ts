export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  duration: string;
  year: string;
  challenge: string;
  approach: string[];
  solution: string[];
  results: { metric: string; label: string }[];
  tech: string[];
  gradient: string;
  image?: string;
  featured?: boolean;
  /** Passcode-gated live demo running on sample data (one-click unlock link). */
  demoUrl?: string;
  /** Visible passcode shown next to the demo link. */
  demoPasscode?: string;
  /** Screenshot of the running demo (shown on the detail page). */
  snapshot?: string;
  /** Approximate monthly cost to run the system in production, e.g. "~$35/mo". */
  runningCost?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "southwest-gases-voice-concierge",
    client: "Southwest Gases",
    industry: "Energy & Utilities",
    title: "An always-on voice concierge that handles every inbound call and books outbound pitches in its spare time.",
    summary:
      "A natural-language voice agent that fields every customer call, navigates account-specific data, and runs outbound campaigns for the marketing team without ever sounding like a bot.",
    duration: "9 weeks",
    year: "2025",
    featured: true,
    gradient: "from-violet-500/40 via-fuchsia-500/20 to-cyan-500/30",
    image: "/posters/southwest-gases-voice-concierge.webp",
    challenge:
      "Southwest Gases was losing 22% of inbound calls to abandonment during peak hours and burning ops budget on after-hours staffing. The marketing team also had a backlog of warm leads that nobody had time to call.",
    approach: [
      "Mapped every inbound call type billing, outages, new connections, complaints into a tiered intent model.",
      "Indexed customer records, plan documents, and SOPs into a secure retrieval layer the agent could query at sub-second latency.",
      "Designed a brand-aligned voice persona with regional accent calibration and explicit fallbacks for sensitive intents (medical hardship, payment disputes).",
      "Wired a parallel outbound mode for the marketing team same brain, different objective, full opt-out compliance.",
    ],
    solution: [
      "24/7 inbound voice agent answering on the first ring across all 18 service regions.",
      "Per-call transcripts, recordings, sentiment, and outcomes synced to Google Sheets and routed by department.",
      "Automatic email digest to the ops lead every morning with flagged escalations.",
      "Outbound dialer that pitches new gas plans to qualified leads, books site surveys, and logs every objection.",
    ],
    results: [
      { metric: "97%", label: "of inbound calls resolved without human handoff" },
      { metric: "31%", label: "lift in qualified outbound conversions" },
      { metric: "6,200+", label: "staff hours automated per year" },
    ],
    tech: ["Vapi", "Twilio", "ElevenLabs", "GPT-4o", "Google Sheets API", "n8n"],
  },
  {
    slug: "southwest-gases-erp",
    client: "Southwest Gases",
    industry: "Energy & Utilities",
    title: "A full order-to-cash ERP that runs the whole gas business, from the delivery board to the QuickBooks invoice.",
    summary:
      "A custom operations system for a packaged and bulk gas distributor: order entry, a drag-and-drop delivery and pickup board, cylinder rent ledgers, and invoices that generate on delivery and sync straight to QuickBooks, with role-based views that keep every price off the drivers' screens.",
    duration: "16 weeks",
    year: "2026",
    featured: true,
    gradient: "from-violet-500/40 via-fuchsia-500/20 to-cyan-500/30",
    image: "/posters/southwest-gases-erp.webp",
    demoUrl: "https://swg-erp-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/swg-erp.webp",
    runningCost: "~$35/mo",
    challenge:
      "The business ran on spreadsheets, paper bills of lading, and manual QuickBooks entry. Deliveries were scheduled by phone, cylinder rents were tracked by hand, and every invoice was retyped, so numbers drifted, month-end dragged on for days, and drivers routinely saw pricing they were never meant to.",
    approach: [
      "Mapped the real order-to-cash flow with the team, from a phoned-in order to a paid invoice, and turned it into one delivery-first workflow.",
      "Built role-based access from the ground up so office staff see everything and drivers see documents with no price, rate, or balance anywhere, enforced on the server rather than hidden in the UI.",
      "Modelled cylinder rents as an append-only ledger with derived balances, so a count is never typed twice and history can never be edited away.",
      "Wired real QuickBooks Online sync with a working fallback, so the system runs end to end in a demo and flips to live accounting with a single connection.",
    ],
    solution: [
      "Order entry with type-ahead customers, inline product creation, and below-list price overrides that log themselves.",
      "A day and week delivery board with cross-day drag-and-drop, recurring deliveries, drawn signature capture, and auto-generated BOL and shipping-paper PDFs.",
      "Invoices that build themselves on delivery, carry hazmat and tax correctly, email through the office, and push to QuickBooks under the same number both systems agree on.",
      "A dashboard of live KPIs, a FIFO cylinder-aging alert, and nightly cron jobs that pull payment status and reconcile anything that failed to sync.",
    ],
    results: [
      { metric: "Days → min", label: "month-end invoicing and reconciliation" },
      { metric: "0", label: "prices, rates, or balances visible to any driver" },
      { metric: "100%", label: "of invoices reconciled against QuickBooks automatically" },
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "QuickBooks Online", "Firebase Auth", "SendGrid", "Google Cloud"],
  },
  {
    slug: "southwest-gases-delivery-schedule",
    client: "Southwest Gases",
    industry: "Energy & Utilities",
    title: "A shared delivery board the whole team runs on, wired to an AI connector that answers 'is it scheduled?' without opening the app.",
    summary:
      "A live delivery schedule the office and drivers share in real time, plus a read-only AI connector so anyone can ask ChatGPT or Claude whether an order is on the board or a delivery is done, and get the answer straight from the schedule without touching the app.",
    duration: "5 weeks",
    year: "2026",
    gradient: "from-fuchsia-500/25 via-violet-500/20 to-cyan-500/20",
    image: "/posters/southwest-gases-delivery-schedule.webp",
    demoUrl: "https://swg-delivery-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/swg-delivery.webp",
    runningCost: "~$5/mo",
    challenge:
      "Before every route, the office and the drivers burned the morning on phone calls: is this order on today's board, did that delivery actually go out, what changed since yesterday. The answers lived in one person's head and a paper sheet, so nothing was auditable and nobody could check without interrupting someone.",
    approach: [
      "Built a single shared board on a real-time database, so a change one person makes shows up instantly for everyone, with no login to slow the team down.",
      "Kept the whole thing deliberately lightweight, so drivers could open it on a phone and the office could run the day from one screen.",
      "Layered a read-only AI connector on top that exposes just two questions, whether an order has been entered and whether a delivery has been completed, so the schedule can answer for itself.",
      "Locked the connector to read-only behind a shared passcode, so an assistant can look but nothing outside the app can ever change a delivery.",
    ],
    solution: [
      "A real-time delivery board shared across the office and drivers, with full status and a change history behind every stop.",
      "A hosted ChatGPT and Claude connector that answers scheduling questions in plain language, pulling live from the same board.",
      "Partial, case-insensitive customer search, so a half-remembered name still finds the delivery.",
      "One central portal for routes, live driver status, and weekly performance summaries that generate on their own.",
    ],
    results: [
      { metric: "0", label: "daily ops coordination calls needed" },
      { metric: "100%", label: "route visibility in real time" },
      { metric: "24/7", label: "schedule answers straight from ChatGPT or Claude" },
    ],
    tech: ["React", "Vite", "Firebase Realtime Database", "Vercel", "Model Context Protocol", "ChatGPT", "Claude"],
  },
  {
    slug: "gohappy-club-member-assistant",
    client: "GoHappy Club",
    industry: "Senior Wellness · D2C",
    title: "An omnichannel WhatsApp + in-app assistant that knows every member by name and when to escalate.",
    summary:
      "A multilingual conversational AI for a senior-citizen membership club, delivering tailored answers across WhatsApp and in-app, with memory, tone-matching, and clean escalation to humans for finance and medical questions.",
    duration: "12 weeks",
    year: "2025",
    featured: true,
    gradient: "from-cyan-500/40 via-teal-500/20 to-violet-500/30",
    image: "/posters/gohappy-club-member-assistant.webp",
    demoUrl: "https://gohappy-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/gohappy.webp",
    runningCost: "~$50/mo at demo volume",
    challenge:
      "GoHappy's members range from 55 to 92, message in 6 different languages, and ask everything from event RSVPs to insurance claim status. The support team was overwhelmed and response times were creeping past 8 hours.",
    approach: [
      "Built a unified brain over the club's CRM, event calendar, knowledge base, and member profiles.",
      "Per-member long-term memory so the bot remembered last week's questions, preferences, and family details.",
      "Tone-detection layer that mirrored each member's pace, language, and formality.",
      "Strict escalation rules: any finance, insurance, or medical query routes to a named human within 2 minutes.",
    ],
    solution: [
      "Live across WhatsApp Business and the in-app inbox with a shared conversation history.",
      "Replies in Hindi, English, Marathi, Tamil, Bengali, and Telugu with code-switching support.",
      "Voice-note transcription so members can speak instead of type.",
      "Weekly retraining loop using flagged conversations and CSAT signals.",
    ],
    results: [
      { metric: "92%", label: "of first-touch queries resolved by AI" },
      { metric: "4.8/5", label: "member CSAT, up from 3.9" },
      { metric: "<45s", label: "median response time, 24/7" },
    ],
    tech: ["WhatsApp Cloud API", "Claude", "Pinecone", "Supabase", "LangChain", "Whisper"],
  },
  {
    slug: "linkedin-lead-intelligence-engine",
    client: "Multi-tenant",
    industry: "B2B SaaS & Agencies",
    title: "A LinkedIn lead-intelligence engine that delivers verified, enriched, ready-to-pitch prospects for cents on the dollar.",
    summary:
      "A custom lead-gen system that scrapes targeted LinkedIn audiences, enriches via 6 data sources, cascades email verification across cheap APIs, and outputs personalized openers all in one script tailored per client.",
    duration: "Ongoing",
    year: "2024–2026",
    featured: true,
    gradient: "from-fuchsia-500/40 via-violet-500/20 to-cyan-500/30",
    image: "/posters/linkedin-lead-intelligence-engine.webp",
    challenge:
      "Agency and SaaS clients were paying a significant premium per verified B2B lead and still getting 18% bounce rates. The cost of pipeline was eating their unit economics alive.",
    approach: [
      "Built modular ICP filters per client (industry, headcount, tech stack, funding, hiring signals).",
      "Cascaded enrichment across Apollo, Clearbit, and proprietary scrapers fall through only when needed.",
      "Verified emails through a price-aware waterfall (NeverBounce → ZeroBounce → MailboxValidator) that picked the cheapest API likely to succeed.",
      "Generated 3 personalized opener variants per lead using contextual signals (recent posts, mutual connections, news).",
    ],
    solution: [
      "Per-client tailored script with their ICP baked in.",
      "Daily lead drops to Google Sheets, Airtable, or directly to Instantly/Smartlead.",
      "Real-time cost dashboard showing $/verified-lead per campaign.",
      "Monthly ICP tuning based on which leads actually converted to meetings.",
    ],
    results: [
      { metric: "94%", label: "lower cost per verified lead vs. prior vendors" },
      { metric: "2.4%", label: "bounce rate across 480k+ verified emails" },
      { metric: "7×", label: "pipeline efficiency vs. previous vendors" },
    ],
    tech: ["Apify", "Apollo", "Clearbit", "NeverBounce", "ZeroBounce", "OpenAI", "Google Sheets"],
  },
  {
    slug: "ai-marketing-campaign-orchestrator",
    client: "Marketrz Agency",
    industry: "Marketing Agencies · DTC",
    title: "Campaign orchestrator that cuts setup time by 80% and lifts reply quality across every channel.",
    summary:
      "An AI-powered campaign engine that drafts copy, generates assets, handles replies, and continuously A/B tests across email, LinkedIn, and SMS turning a week of campaign setup into an afternoon.",
    duration: "Ongoing",
    year: "2024–2026",
    gradient: "from-violet-500/40 via-cyan-500/20 to-fuchsia-500/30",
    image: "/posters/ai-marketing-campaign-orchestrator.webp",
    challenge:
      "Marketing teams were spending 4–5 days per campaign on copy variants, asset cuts, sequence wiring, and reply triage. Quality varied wildly between SDRs and conversion data took weeks to make sense of.",
    approach: [
      "Centralized brand voice, offers, and case studies in a single prompt library.",
      "Auto-generation of channel-specific variants from a single campaign brief.",
      "Reply triage agent that classifies, drafts a reply, and either auto-sends or queues for human review.",
      "Continuous experimentation: every campaign launches with 4–6 variants, winners auto-promote.",
    ],
    solution: [
      "Campaign builder that takes a brief and outputs a sequenced, multi-channel campaign in under an hour.",
      "Reply copilot embedded in Gmail and LinkedIn that drafts contextual responses.",
      "Asset repurposing: one case study → email, LinkedIn post, ad copy, landing page, video script.",
      "Weekly digest with what worked, what didn't, and the next experiment to run.",
    ],
    results: [
      { metric: "80%", label: "reduction in campaign setup time" },
      { metric: "3.1×", label: "lift in positive reply rate" },
      { metric: "12hrs", label: "saved per SDR per week on reply handling" },
    ],
    tech: ["n8n", "Instantly", "Smartlead", "Claude", "GPT-4o", "Webflow"],
  },
  {
    slug: "adfactors-pr-wire-booking",
    client: "Adfactors PR",
    industry: "PR & Communications",
    title: "A single-window wire-booking platform that turns 178 rate cards into a client-ready quote in minutes.",
    summary:
      "An internal platform for PR consultants to browse domestic and international press-release wire rate cards, build a single-window booking request, and generate a client-ready PDF quote, with a backend console where Partnerships edits every rate and catalogue item in real time.",
    duration: "7 weeks",
    year: "2026",
    gradient: "from-violet-500/40 via-fuchsia-500/20 to-cyan-500/30",
    image: "/posters/adfactors-pr-wire-booking.webp",
    challenge:
      "Consultants hand-built every quote from dozens of regional rate-card spreadsheets, so quotes were slow, error-prone, and inconsistent between people. Partnerships had no single source of truth for rates, and updating a price meant re-sending files to the whole team.",
    approach: [
      "Sat with the Partnerships and Operations team and turned the 2026 rate cards, 178 line items across domestic and international wires, into one structured catalogue.",
      "Designed a single-window request flow so a consultant picks wires, quantities, and add-ons in one place instead of stitching spreadsheets together.",
      "Built a backend console where Partnerships edits any rate or catalogue item live, so the price a consultant sees is always the current one.",
      "Generated the quote as a branded, client-ready PDF on the spot, matching the format clients already expect.",
    ],
    solution: [
      "One catalogue of every domestic and international wire, searchable and always current.",
      "A single-window builder that assembles a full request and prices it as you go.",
      "Client-ready PDF quotes generated in the browser, with no manual formatting.",
      "A passcode-gated admin console for Partnerships to manage rates and catalogue items without touching code.",
    ],
    results: [
      { metric: "178", label: "wire rate cards unified into one live catalogue" },
      { metric: "Minutes", label: "to build a client-ready PDF quote, down from hours" },
      { metric: "1", label: "source of truth Partnerships edits in real time" },
    ],
    tech: ["Next.js", "React", "Tailwind", "PostgreSQL", "Prisma", "jsPDF", "Google Cloud"],
  },
  {
    slug: "nuvero-outreach-engine",
    client: "Nuvero AI",
    industry: "Sales & Outreach",
    title: "An outreach engine that finds prospects, resolves verified contacts, and drafts every email, with a human approving each send.",
    summary:
      "Nuvero's own end-to-end outreach engine: it discovers leads across sources, dedupes and scores them, resolves verified contacts with provenance, drafts a personalized email for each under strict no-invented-facts rules, holds every send behind a one-click human approval, then paces delivery to protect the sending domain.",
    duration: "Ongoing",
    year: "2025–2026",
    gradient: "from-cyan-500/40 via-teal-500/20 to-violet-500/30",
    image: "/posters/nuvero-outreach-engine.webp",
    demoUrl: "https://nuvero-outreach-frontend-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/nuvero-outreach.webp",
    runningCost: "~$45/mo + LLM usage",
    challenge:
      "The bottleneck in outreach was never writing the email. It was discovery, deduplication, and finding a real contact you could trust, then doing it again every day without burning the domain or emailing the wrong person.",
    approach: [
      "Built a daily pipeline that collects, normalizes, dedupes, filters, and scores leads before a human ever looks at them.",
      "Resolved contacts from multiple sources and attached provenance and a confidence score to every address, so nothing is a guess.",
      "Composed a personalized email per lead under strict no-invented-facts guards, so the model never fabricates a detail to fill a sentence.",
      "Put a human approval gate in front of every send, then drained an auto-send queue that is throttled and capped to keep the domain healthy.",
    ],
    solution: [
      "A one-command daily run that turns raw sources into scored, contactable leads.",
      "An approvals view where each drafted email is read in full with the contact's provenance and confidence before it can go out.",
      "Deliverability-safe sending that is throttled and capped, with suppression and bounce tracking built in.",
      "A server-rendered dashboard for run health, contacts, and a live log of every send.",
    ],
    results: [
      { metric: "~10 min", label: "daily review to run the whole outreach pipeline" },
      { metric: "0", label: "emails sent without a human approving the draft" },
      { metric: "100%", label: "of contacts carry provenance and a confidence score" },
    ],
    tech: ["Python", "OpenAI", "Gmail API", "PostgreSQL", "SSE Dashboard"],
  },
  {
    slug: "meridian-realty-inbound-qualifier",
    client: "Meridian Realty",
    industry: "Real Estate",
    title: "An AI SDR that qualifies every inbound lead in 90 seconds and books the showing while interest is hot.",
    summary:
      "A voice + chat hybrid that responds to inbound property inquiries the moment they land, qualifies budget and timeline, and books site visits directly into agent calendars.",
    duration: "6 weeks",
    year: "2026",
    gradient: "from-cyan-500/40 via-violet-500/20 to-fuchsia-500/30",
    image: "/posters/meridian-realty-inbound-qualifier.webp",
    challenge:
      "Meridian was losing 60% of inbound leads to slow response times. By the time an agent called back, the buyer had already toured a competitor's listing.",
    approach: [
      "Instant chat response on website, WhatsApp, and Instagram DMs the moment a lead lands.",
      "Voice agent fallback that calls the lead within 60 seconds if chat goes unanswered.",
      "Property-matching engine that surfaces 3 best-fit listings based on stated needs.",
      "Calendar integration that books the showing without human involvement.",
    ],
    solution: [
      "Multi-channel first response in under 60 seconds, 24/7.",
      "Live property recommendations pulled from the MLS feed in real time.",
      "Agent calendar sync with auto-rescheduling on cancellations.",
      "Post-showing follow-up sequence with offer-pressure messaging.",
    ],
    results: [
      { metric: "4×", label: "increase in showings booked per month" },
      { metric: "58s", label: "median first-response time" },
      { metric: "23%", label: "GMV uplift in the first quarter" },
    ],
    tech: ["Vapi", "WhatsApp Cloud API", "Cal.com", "OpenAI", "Supabase", "n8n"],
  },
  {
    slug: "northwind-logistics-ops-copilot",
    client: "Northwind Logistics",
    industry: "Logistics & Supply Chain",
    title: "An internal ops copilot that turns 800 pages of SOPs into instant, accurate answers in Slack.",
    summary:
      "A retrieval-augmented copilot that ingests SOPs, vendor contracts, and tariff schedules, then answers ops questions in Slack with citations slashing onboarding time and reducing costly routing errors.",
    duration: "8 weeks",
    year: "2025",
    gradient: "from-violet-500/40 via-fuchsia-500/30 to-cyan-500/40",
    image: "/posters/northwind-logistics-ops-copilot.webp",
    challenge:
      "Northwind's ops team handled 4,000+ shipments a week across 17 jurisdictions. New hires took 4 months to ramp, and routing mistakes carried a significant cost per incident.",
    approach: [
      "Ingested SOPs, vendor contracts, tariff documents, and incident postmortems into a vector store.",
      "Built a Slack-native copilot with citation-linked answers and confidence scoring.",
      "Added a 'risk flag' feature for queries involving hazmat, customs, and time-sensitive cargo.",
      "Set up a feedback loop where ops leads upvote/correct answers to retrain weekly.",
    ],
    solution: [
      "Slack copilot answering 500+ ops queries per week with citations.",
      "Risk-flagging on sensitive shipment categories with mandatory human review.",
      "Onboarding 'tour' that walks new hires through the SOP corpus interactively.",
      "Quarterly content audit dashboard for SOP gaps and contradictions.",
    ],
    results: [
      { metric: "62%", label: "faster ramp time for new ops hires" },
      { metric: "78%", label: "drop in routing-related incidents" },
      { metric: "1,800hrs", label: "annual ops time recovered" },
    ],
    tech: ["LangChain", "Pinecone", "Slack API", "GPT-4o", "Supabase", "Temporal"],
  },
  {
    slug: "lumina-studios-content-engine",
    client: "Lumina Studios",
    industry: "Marketing & Media",
    title: "A content engine that 10x'd a creative agency's output without diluting the brand voice.",
    summary:
      "An end-to-end AI content pipeline for a boutique creative agency blog posts, video scripts, ad creative, and social cuts shipped in brand voice, with human editors orchestrating instead of typing.",
    duration: "10 weeks",
    year: "2025",
    gradient: "from-fuchsia-500/40 via-cyan-500/20 to-violet-500/30",
    image: "/posters/lumina-studios-content-engine.webp",
    challenge:
      "Lumina was turning down retainer expansions because their senior writers were maxed out. Hiring more was slow, expensive, and risked diluting the distinctive voice clients paid premiums for.",
    approach: [
      "Reverse-engineered Lumina's voice into a prompt library tone, cadence, signature phrases, and forbidden words.",
      "Built per-client style profiles layered on top of the house voice so each brand still felt unmistakably theirs.",
      "Designed a brief → outline → draft → fact-check → editorial review pipeline with humans only on the high-leverage steps.",
      "Wired a repurposing engine that turned every long-form asset into a LinkedIn carousel, X thread, IG reel script, and newsletter blurb.",
    ],
    solution: [
      "AI-assisted production line shipping 80+ content pieces per week across 14 client brands.",
      "Editor dashboard with review queues, voice-drift alerts, and one-click rewrites.",
      "Auto-repurposing into 6 formats per long-form piece.",
      "Performance attribution tying each asset back to leads, demos, and revenue.",
    ],
    results: [
      { metric: "10×", label: "increase in monthly content output" },
      { metric: "0", label: "drop in client retention or NPS" },
      { metric: "+2.3×", label: "average retainer size after expansion" },
    ],
    tech: ["Claude", "GPT-4o", "Notion", "Webflow", "Descript", "n8n"],
  },
  {
    slug: "vitopia-campus-assistant",
    client: "VITopia (VIT)",
    industry: "Education · Student Services",
    title: "A multilingual campus copilot that answers students in seconds, grounded in the university's own knowledge.",
    summary:
      "A retrieval-grounded assistant for VIT students that answers questions on FFCS, grading, hostel, faculty, and exams in plain language across English and Hindi, pulling only from a curated campus knowledge base so it never makes things up.",
    duration: "6 weeks",
    year: "2026",
    gradient: "from-cyan-500/40 via-teal-500/20 to-violet-500/30",
    image: "/posters/vitopia-campus-assistant.webp",
    demoUrl: "https://vit-chatbot-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/vit-chatbot.webp",
    runningCost: "~$25/mo",
    challenge:
      "Students hunted through PDFs, notices, and portal pages for answers to the same recurring questions, and the support desk fielded the overflow. Anything time-sensitive, like an FFCS rule or an exam pattern, was slow to find and easy to get wrong.",
    approach: [
      "Built a curated campus knowledge base and indexed it into a fast retrieval layer, so every answer is grounded in a real source, not a guess.",
      "Tuned the assistant to reply in the student's own language, English or Hindi, and to keep answers short and specific.",
      "Wired it onto Google's Vertex Gemini with no key to leak, running on the university's own cloud footprint.",
      "Kept personal-record features behind an explicit opt-in, so the public assistant only ever answers general campus questions.",
    ],
    solution: [
      "A web chat copilot that answers FFCS, grading, hostel, faculty, and exam questions with retrieval-grounded replies.",
      "Multilingual support that mirrors how students actually ask, including Hinglish.",
      "Cited, knowledge-base-backed answers that stay accurate as the source is updated.",
      "A lightweight, mobile-friendly interface a student can open between classes.",
    ],
    results: [
      { metric: "24/7", label: "instant answers, no support queue" },
      { metric: "2", label: "languages handled natively (English + Hindi)" },
      { metric: "0", label: "invented facts, every answer is grounded" },
    ],
    tech: ["FastAPI", "Vertex AI", "Gemini 2.5 Flash", "RAG", "Cloud Run"],
  },
  {
    slug: "swg-delivery-connector",
    client: "Southwest Gases",
    industry: "Energy & Utilities · AI Connector",
    title: "A read-only connector that lets ChatGPT and Claude answer straight from the delivery board.",
    summary:
      "A hosted MCP connector for the Southwest Gases delivery schedule, so anyone on the team can ask ChatGPT or Claude whether an order is on the board or a delivery is done and get the answer live, without opening the app or seeing anything they shouldn't.",
    duration: "2 weeks",
    year: "2026",
    gradient: "from-violet-500/40 via-fuchsia-500/20 to-cyan-500/30",
    image: "/posters/swg-delivery-connector.webp",
    demoUrl: "https://swg-mcp-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/swg-mcp.webp",
    runningCost: "~$0/mo (serverless)",
    challenge:
      "The delivery board answered the team's day-to-day questions, but only if you opened it. People wanted to ask their AI assistant 'is the Riverside order scheduled?' and get a straight answer, without a login and without exposing prices or invoices.",
    approach: [
      "Exposed the schedule through the Model Context Protocol as a small set of read-only tools an assistant can call.",
      "Scoped the tools to answer only whether something is scheduled and its status, never prices, quantities, or invoices.",
      "Locked the connector to read-only behind OAuth, so an assistant can look but nothing outside the app can change a delivery.",
      "Hosted it serverless so it costs effectively nothing to keep running.",
    ],
    solution: [
      "Five read-only tools: get deliveries, search, get one delivery, list recurring, and schedule coverage.",
      "Plain-language answers in ChatGPT or Claude, pulled live from the same board the team runs on.",
      "A safe surface that never leaks pricing or financial fields.",
      "A one-line setup for any MCP-capable assistant.",
    ],
    results: [
      { metric: "5", label: "read-only tools exposed to any assistant" },
      { metric: "0", label: "prices or invoices ever exposed" },
      { metric: "Live", label: "answers straight from the delivery board" },
    ],
    tech: ["Model Context Protocol", "Node.js", "Firebase RTDB", "Vercel", "OAuth"],
  },
  {
    slug: "nuvero-automation-workflows",
    client: "Nuvero AI",
    industry: "Automation · Workflows",
    title: "The workflow automations that run marketing, distribution, and follow-ups while the team sleeps.",
    summary:
      "A library of n8n automations Nuvero builds and runs: AI content generation, omnichannel distribution, lead intake, and payment follow-ups, each wired end to end so recurring manual work simply stops being manual.",
    duration: "Ongoing",
    year: "2025–2026",
    gradient: "from-fuchsia-500/40 via-cyan-500/20 to-violet-500/30",
    image: "/posters/nuvero-automation-workflows.webp",
    demoUrl: "https://n8n-workflows-demo-629748840531.us-central1.run.app/?k=nuvero.space",
    demoPasscode: "nuvero.space",
    snapshot: "/demos/n8n.webp",
    runningCost: "~$15/mo + LLM usage",
    challenge:
      "The highest-leverage work was also the most repetitive: drafting content in three formats, fanning approved announcements out to every channel, chasing leads and unpaid invoices. Done by hand it was slow, easy to drop, and impossible to scale.",
    approach: [
      "Mapped each recurring process into an explicit, observable workflow with retries and clear failure states.",
      "Put AI agents where judgement was needed (drafting, rewriting) and plain logic everywhere else.",
      "Wired the workflows into the tools already in use, from Airtable to Gmail to QuickBooks, with no new logins.",
      "Kept a human approval gate wherever something left the building.",
    ],
    solution: [
      "Content generation: one record fans out to three AI agents drafting WhatsApp, email, and push copy in parallel.",
      "Daily distribution: approved announcements delivered to every active user across channels in one run.",
      "Lead intake and follow-up: new leads emailed, logged, and chased on a schedule.",
      "Payment follow-ups: QuickBooks checked daily and the right reminder or overdue alert sent automatically.",
    ],
    results: [
      { metric: "0", label: "manual sends once a workflow is live" },
      { metric: "3", label: "channels generated from one brief" },
      { metric: "Daily", label: "follow-ups that never get forgotten" },
    ],
    tech: ["n8n", "OpenAI", "Airtable", "Gmail API", "QuickBooks", "WhatsApp Cloud API"],
  },
  {
    slug: "newish-brand-portal",
    client: "Newish",
    industry: "Creator Economy · Payments",
    title: "A creator-rewards platform rebuilt into a secure, money-moving brand portal, without breaking the app already in users' hands.",
    summary:
      "Newish pays creators to post. We took a fragile single-file backend, with the brand portal's APIs never built and money-touching routes wide open, and rebuilt it into a secure, audited platform: brand top-ups in and automated creator payouts out on a double-entry ledger, a role-gated admin and moderation console, and a rebuilt brand portal, all while the mobile app already in users' hands kept running untouched.",
    duration: "8 weeks",
    year: "2026",
    gradient: "from-cyan-500/40 via-teal-500/20 to-violet-500/30",
    image: "/posters/newish-brand-portal.webp",
    challenge:
      "The live product ran on one 1,616-line server.js: the brand portal's APIs returned 404 and were never built, the web portal was a 90% static shell whose few real calls all failed, and the reward engine handed out money as a side effect of an unauthenticated GET, alongside IDOR holes on user data. The mobile app in the field depended on those exact routes, so nothing could be ripped out.",
    approach: [
      "Audited the running system and locked a roadmap: freeze the mobile app's existing /api/social/* routes so nothing already installed breaks, and build a new secure surface beside them.",
      "Hardened the core: JWT with refresh tokens, ownership and IDOR checks, zod validation, rate limiting, helmet, and structured logging, and made the in-request reward engine safe with Mongo transactions, per-user locks, and idempotency.",
      "Built real money movement: brand top-ups in and automated creator payouts out on a double-entry ledger, with manual KYC review, reconciliation, and idempotent transactions (Razorpay + RazorpayX, INR-native).",
      "Rebuilt the brand portal and a role-gated admin console: real-time stats, brand approvals, a content-moderation queue, team invites, and a media content vault, all mobile-responsive.",
    ],
    solution: [
      "A backwards-compatible backend: legacy social routes frozen for the live app, a new versioned /api/v1 surface for the portal and admin.",
      "A brand portal with real analytics, paginated and pinnable posts, role-based team access, and a searchable content vault.",
      "An admin portal: real-time platform stats, brand approvals, content moderation, and admin-initiated payouts gated behind KYC.",
      "A hardened, observable service: helmet, rate limits, input sanitization, structured pino logs, and an automated test suite.",
    ],
    results: [
      { metric: "0", label: "breaking changes to the app already in users' hands" },
      { metric: "92/100", label: "mobile performance score, up from 65" },
      { metric: "28%", label: "faster initial load, with a 24% smaller bundle" },
    ],
    tech: ["Node.js", "Express", "MongoDB", "JWT", "Razorpay / RazorpayX", "React", "Vite", "Cloudinary", "Render"],
  },
  {
    slug: "digital-protection-desk",
    client: "Public Institution",
    industry: "Brand & Reputation Protection",
    title: "A protection desk that finds every fake page, copied reel and scam site using an institution's name, and hands staff a finished complaint for each one.",
    summary:
      "A large public institution with millions of followers was being copied faster than anyone could report it: impersonator accounts, re-uploaded reels, look-alike websites asking for payments, and misleading videos. We built the infrastructure that watches for all of it, proves what is theirs, and turns every finding into a ready-to-file complaint routed to the right platform, registrar or authority.",
    duration: "6 weeks",
    year: "2026",
    gradient: "from-red-500/40 via-orange-500/20 to-amber-500/30",
    image: "/posters/digital-protection-desk.webp",
    challenge:
      "Fake accounts used the institution's registered logo, scam websites copied its official text and collected payments from followers, and edited reels spread faster than staff could find them. Each platform wanted a different form, different evidence and a different legal basis, so most problems were never reported at all, and the few that were often came back rejected.",
    approach: [
      "Registered every original photo and video with picture and sound fingerprints, so a cropped, flipped or re-voiced re-upload still matches its source.",
      "Set up early warning: newly registered domains, live certificate feeds, ads using the name, and nightly checks of around 3,200 look-alike spellings, each site scored on logo use, copied text, payment requests and claims to be official.",
      "Mapped every takedown route (Meta IP reports, platform forms, registrars, hosts, payment apps, domain disputes, cybercrime, legal notices) to the evidence and wording each one accepts.",
      "Added a paste-a-link investigation: AI reads the post, decides what kind of problem it is, and drafts the report, while staff keep the final say on every filing.",
    ],
    solution: [
      "One case desk: every finding becomes a case with hashed evidence, the best reporting route picked for it, and a single 'Report it' card with every field already filled in.",
      "Copy, impersonation and look-alike finders across video platforms, social accounts, search, reverse image search and new websites, scored and matched to the originals.",
      "Scam-network linking: the same phone number, payment ID or site across fakes is joined into one stronger complaint, with a printable 'check before you pay' poster for the public.",
      "Tracking to the outcome, follow-up reminders and escalations, a daily summary and a monthly report, with 24 scheduled jobs running the watch on their own.",
    ],
    results: [
      { metric: "3,200+", label: "look-alike domains checked every night" },
      { metric: "24", label: "watch jobs running without anyone pressing a button" },
      { metric: "1 card", label: "per problem: the route, the evidence and the filled-in complaint" },
    ],
    tech: ["Python", "Claude", "Gemini", "Meta IP Reporting", "YouTube Data API", "CertStream", "ffmpeg", "Tesseract", "Headless Chrome", "Google Cloud Run"],
  },
  {
    slug: "figured-media-website",
    client: "Figured Media",
    industry: "Marketing & Media",
    title: "A film-led web presence for a creator agency, with brand and creator enquiries wired straight into one sheet.",
    summary:
      "Figured Media sells films and creators, so its site shows the work moving. We built the full presence, from home to newsroom, around short silent cuts of its own campaigns, with separate intake for brands and creators.",
    duration: "Pre-launch build",
    year: "2026",
    gradient: "from-red-500/40 via-orange-500/20 to-amber-500/30",
    image: "/posters/figured-media-website.webp",
    challenge:
      "An influencer agency is judged on its content, but video-heavy sites are usually slow and hard to update. Figured Media also speaks to two audiences at once, brands planning campaigns and creators looking for work, and each needs its own way in.",
    approach: [
      "Worked from the approved designs, and matched the colours and type to the Figma file.",
      "Cut campaign and office footage into silent clips of a few seconds, each with a still first frame so pages never open on a blank box.",
      "Kept shared text in one file and every article in its own, so news, FAQs and offices change without touching a layout.",
      "Checked layouts down to 320px screens, and switched all motion off for visitors who ask for less of it.",
    ],
    solution: [
      "A complete site: home, about, work, solutions, creator onboarding, careers, news, FAQs and contact.",
      "A film library that drives the hero, the work cards and the solutions page.",
      "Brand, creator and newsletter forms built to file into separate tabs of a Google Sheet the team owns.",
      "Static pages with no server to run, so there is little to maintain and little to break.",
    ],
    results: [
      { metric: "26", label: "short films cut and placed across the site" },
      { metric: "3", label: "enquiry streams, each with its own tab" },
      { metric: "0", label: "servers to maintain" },
    ],
    tech: ["Astro", "TypeScript", "Google Apps Script", "Google Sheets", "ffmpeg", "Figma", "Vercel"],
  },
  // Client deliberately unnamed: the work is under NDA. Keep their name, internal
  // terms, figures and demo link out of this entry.
  {
    slug: "client-health-dashboard",
    client: "Professional Services Firm",
    industry: "B2B · Account Intelligence",
    title: "A client health dashboard that turns one Excel sheet into renewals, dues and at-risk accounts at a glance.",
    summary:
      "Drop in the spreadsheet the team already keeps and it becomes a working dashboard: which contracts are ending, who owes what, and which clients need attention first. The sheet is read in the browser and never uploaded.",
    duration: "Working prototype",
    year: "2026",
    gradient: "from-violet-500/40 via-fuchsia-500/20 to-cyan-500/30",
    image: "/posters/client-health-dashboard.webp",
    challenge:
      "Account data often lives in one wide spreadsheet. Everything is in there, but nobody can see which clients are drifting until a renewal or a payment has already slipped.",
    approach: [
      "Kept Excel as the source, so nobody has to change how they record their accounts.",
      "Matched columns by their heading rather than position, so a rearranged sheet still loads.",
      "Made the at-risk rule visible and adjustable: contract end dates, overdue payments, escalations and satisfaction scores.",
      "Built the public demo on invented data, with a check that stops the build if a real name appears.",
    ],
    solution: [
      "An overview of renewals, outstanding dues and at-risk clients, with filters, saved views and typo-tolerant search.",
      "Pages for contracts, account managers and business units, plus a full record for every client.",
      "A data checks page that points out gaps and figures that do not add up in the sheet.",
      "Month-on-month history, client comparison, exports and an email-ready summary.",
    ],
    results: [
      { metric: "1 file", label: "in, a full dashboard out" },
      { metric: "11", label: "views built from the same sheet" },
      { metric: "0", label: "spreadsheets uploaded to a server" },
    ],
    tech: ["JavaScript", "Excel", "Python", "openpyxl", "Vercel"],
  },
];

export const featuredCaseStudies = caseStudies.filter((c) => c.featured);

export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);

export const allIndustries = Array.from(
  new Set(caseStudies.map((c) => c.industry)),
);
