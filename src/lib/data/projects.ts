import type { Project, ProjectStatus } from "@/lib/types";

export const TONE: Record<ProjectStatus, string> = {
  LIVE: "#e04a3a",
  SHIPPING: "#f2a93b",
  "R&D": "#8ab4f8",
  CONCEPT: "#8a857f",
  ARCHIVED: "#747976",
};

export const FILTERS: Array<ProjectStatus | "ALL"> = [
  "ALL",
  "LIVE",
  "SHIPPING",
  "R&D",
  "CONCEPT",
  "ARCHIVED",
];

export const PROJECTS: Project[] = [
  {
    name: "Redeemed & Rising Awards",
    kind: "Voting & payments platform",
    status: "SHIPPING",
    summary:
      "Attendees scan a QR, verify by SMS one-time PIN, vote across 12 categories for their conference, pay per vote through a secure online payment gateway and get an SMS receipt. A password-gated dashboard shows live tallies and the revenue split.",
    stack: ["Next.js", "Supabase / Postgres", "Payment gateway webhooks", "BulkSMS", "Vercel"],
    image: "/brand/redeemed-rising-ballot.webp",
    flag: true,
  },
  {
    name: "AutoShow Dealer OS",
    kind: "Dealership storefront & inventory",
    status: "LIVE",
    summary:
      "Live vehicle inventory and digital showroom for a working Bloemfontein dealership, built so the sales floor can publish real stock and on-lot photography straight from a phone.",
    stack: ["Cloudflare Workers", "D1", "R2", "GitHub Actions"],
    href: "https://autoshowbloemfontein.co.za",
    hrefLabel: "autoshowbloemfontein.co.za",
    href2: "/autoshow-live-build",
    href2Label: "WALK THE BUILD",
    image: "/brand/autoshow-live-trim.webp",
    slotHint: "Drop an AutoShow showroom screenshot",
    flag: true,
  },
  {
    name: "AWM Leadership Companion",
    kind: "Leadership development app",
    status: "LIVE",
    summary:
      "Live companion web application for AWM leadership programmes, giving delegates mobile access to schedules, notes, and programme materials.",
    stack: ["React", "Firebase Hosting"],
    href: "https://awm-leadership-companion.web.app",
    hrefLabel: "awm-leadership-companion.web.app",
    image: "/brand/awm-leadership-companion.webp",
    flag: true,
  },
  {
    name: "SocialB00str",
    kind: "Social media growth service (Web & Android)",
    status: "LIVE",
    summary:
      "Social media growth service built by SabelaLogic, with 96 ZAR packages for Instagram, TikTok, Spotify, YouTube and Facebook, Paystack checkout and WhatsApp ordering.",
    stack: ["React", "JavaScript", "Cloudflare Pages", "Paystack", "Android"],
    href: "https://socialboostr.pages.dev/",
    hrefLabel: "Open SocialB00str",
    image: "/builds/socialb00str.webp",
  },
  {
    name: "ShiftSmart",
    kind: "Bolt & e-hailing driver earnings",
    status: "LIVE",
    summary:
      "Log shifts on your phone, see a weekly rand-per-hour heatmap by area, spot dead zones to avoid, and plan higher-earning hours.",
    stack: ["Hourly Heatmap", "Area Rankings", "Offline-First"],
    href: "https://shiftsmart.sabelalogic.workers.dev",
    hrefLabel: "Open ShiftSmart",
    image: "/builds/shiftsmart.webp",
  },
  {
    name: "Repair3D Pro",
    kind: "3D device repair & booking",
    status: "LIVE",
    summary:
      "Interactive 3D repair showcase and booking desk that lets customers inspect device faults and schedule workshop repairs online.",
    stack: ["3D Viewer", "Online Booking", "Workshop Desk"],
    href: "https://repair3d.sabelalogic.co.za",
    hrefLabel: "Open Repair3D Pro",
    image: "/builds/repair3d-pro.webp",
  },
  {
    name: "LLM Council",
    kind: "AI idea stress-testing (Web & Android)",
    status: "LIVE",
    summary:
      "Puts any business or product idea in front of five specialist perspectives, anonymises peer review, and synthesises one clear verdict — with a companion Android app.",
    stack: ["Web App", "Android Companion", "Multi-Model Review"],
    href: "https://llm-council.sabelalogic.workers.dev",
    hrefLabel: "Open LLM Council",
    image: "/builds/llm-council.webp",
  },
  {
    name: "SabelaLogic AI (Web & Android)",
    kind: "Voice & chat assistant",
    status: "LIVE",
    summary:
      "Live browser assistant paired with our Android companion app for hands-free voice chat, read-aloud responses, and creative tools.",
    stack: ["Web Assistant", "Android App", "Voice & Chat"],
    href: "/sabelalogicai",
    hrefLabel: "Open SabelaLogic AI",
    image: "/builds/sabelalogic-ai-android.webp",
    frame: "phone",
  },
  {
    name: "My Mag",
    kind: "Customer loyalty & repair app",
    status: "SHIPPING",
    summary:
      "Mobile customer app built for Bloemfontein Mag Repairs: send a rim photo for a quote, track repair progress, and earn workshop points.",
    stack: ["Android & Web", "Job Tracking", "Loyalty Points"],
    image: "/builds/my-mag.webp",
    frame: "phone",
  },
  {
    name: "Sabela Studio",
    kind: "Studio OS for African agencies",
    status: "SHIPPING",
    summary:
      "Private client rooms with monthly request credits, a shared request board, and one-tap client approvals — built and priced in rand.",
    stack: ["Client Rooms", "Request Board", "Rand Billing"],
    image: "/builds/sabela-studio.webp",
  },
  {
    name: "Sabela Flow",
    kind: "AI front office for local services",
    status: "SHIPPING",
    summary:
      "Guides local service businesses from first customer enquiry and automated quote right through to invoicing and final payment.",
    stack: ["Lead Pipeline", "Quote Builder", "Invoicing"],
    image: "/builds/sabela-flow.webp",
  },
  {
    name: "SkillGate",
    kind: "AI agent skill quality gate",
    status: "R&D",
    summary:
      "Structured audit checklist and security review gate for vetting AI agent skills before teams roll them out.",
    stack: ["Quality Gate", "Security Review", "Audit Reports"],
    image: "/builds/skillgate.webp",
  },

  {
    name: "Sabela Estates",
    kind: "Estate agency platform",
    status: "SHIPPING",
    summary:
      "Agent recruitment and property platform built on a single-tier override structure, with a property command centre and 360° tour viewer. Mid-build.",
    stack: ["Next.js", "Postgres", "360° tours"],
  },
  {
    name: "Sabela Guardian",
    kind: "Personal security mesh",
    status: "R&D",
    summary:
      "Three-node security platform — desktop core engine, mobile field sensor and biometric smartwatch node — with a five-tier multilingual alert framework. Provisional-patent concept documented June 2026, currently at v5.6.0.",
    stack: ["TypeScript", "Vite", "PWA", "Termux"],
  },
  {
    name: "Floorboard",
    kind: "Automotive sales cockpit (Android)",
    status: "SHIPPING",
    summary:
      "Native Android cockpit for vehicle sales: lead intelligence qualifier, deal pipeline and performance gauges, wired to Gemini server-side for lead scoring.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Gemini API"],
  },
  {
    name: "Tender Response Assistant",
    kind: "Retrieval-augmented drafting",
    status: "SHIPPING",
    summary:
      "Feeds B-BBEE certificates, compliance documents and past tender responses into a local vector index, then drafts answers grounded in those documents with citations — no invented facts.",
    stack: ["Python", "Qdrant", "sentence-transformers", "Claude", "Flask"],
  },
  {
    name: "QR Scan Tracker",
    kind: "Print attribution service",
    status: "SHIPPING",
    summary:
      "One QR code across every printed flyer, with each scan logged to an edge database by timestamp, device and country. A stats endpoint returns running totals without the code ever changing.",
    stack: ["Cloudflare Workers", "D1", "TypeScript"],
  },
  {
    name: "WhatsApp Automation Pipelines",
    kind: "On-device AI operations",
    status: "R&D",
    summary:
      "Voice notes transcribed and turned into action items, B2B lead sourcing with paced outreach, and tender-alert monitoring — all running on a headless Android server with quantised local models.",
    stack: ["Termux", "whisper.cpp", "llama.cpp", "FastAPI"],
  },
  {
    name: "Sabela Market",
    kind: "Marketplace",
    status: "CONCEPT",
    summary:
      "Marketplace concept preview running on sample listings. Not open to sellers — published to test the model before any of it is built for real.",
    stack: ["Firebase Hosting"],
  },
  {
    name: "BIITEOTB",
    kind: "Streetwear commerce",
    status: "ARCHIVED",
    summary:
      "Storefront build, shelved. Kept on the roster because a portfolio that only shows wins is not a portfolio.",
    stack: ["Firebase"],
  },
];
