export interface GumroadProduct {
  slug: string;
  title: string;
  summary: string;
  group: "For local businesses" | "For developers" | "Salon kits" | "Bundles";
  price: string;
  image?: string;
}

export const GUMROAD_PRODUCTS: GumroadProduct[] = [
  {
    slug: "wlzbx",
    title: "SA Booking Website Templates: Take Paystack Deposits in Rand (5 Niches)",
    summary: "Five ready-to-launch booking websites (barber, salon, tutor, spaza shop, and car wash) wired to take rand deposits upfront.",
    group: "For local businesses",
    price: "ZAR 869.38",
    image: "/builds/gumroad-wlzbx.webp",
  },
  {
    slug: "efgvub",
    title: "WhatsApp Booking + Paystack Deposits for WordPress (ZAR)",
    summary: "WordPress plugin that takes a rand deposit before a booking goes to WhatsApp, with automatic slot holds and confirmation webhooks.",
    group: "For local businesses",
    price: "ZAR 443.56",
  },
  {
    slug: "tuvtes",
    title: "n8n Lead Follow-up Pack: Consent-First WhatsApp & Sheets Workflows (POPIA notes)",
    summary: "Five importable automation workflows for South African businesses, with POPIA consent notes and setup checklists.",
    group: "For local businesses",
    price: "ZAR 390.33",
  },
  {
    slug: "sqtzv",
    title: "Small-Business Finance Model: Cash Flow, Break-even & Stock (SA VAT)",
    summary: "Six-tab spreadsheet covering dashboard, inputs, cash flow, break-even, and stock with a 15% SA VAT switch and cash-buffer alerts.",
    group: "For local businesses",
    price: "ZAR 248.39",
  },
  {
    slug: "wrjjov",
    title: "Freelance CRM for Notion: Clients, Quotes, Invoices & SA VAT (ZAR)",
    summary: "Notion workspace for South African freelancers: clients, projects, quotes, invoices, expenses, and 15% VAT tracking in rand.",
    group: "For local businesses",
    price: "ZAR 195.17",
  },
  {
    slug: "abpvni",
    title: "Tokens to Figma: Import Design Tokens as Figma Styles & Variables",
    summary: "Figma plugin that imports your design tokens directly into Figma colour styles, variables, text styles, and shadows.",
    group: "For developers",
    price: "ZAR 266.14",
    image: "/builds/gumroad-abpvni.webp",
  },
  {
    slug: "nbopy",
    title: "Repo Health Checker: Score Any Code Repo in One Command",
    summary: "One-command CLI tool that runs 13 weighted checks on any local repository and outputs a 0–100 score, A–E grade, and report.",
    group: "For developers",
    price: "ZAR 195.17",
    image: "/builds/gumroad-nbopy.webp",
  },
  {
    slug: "peiebk",
    title: "Repo Opener: Open Any GitHub Repo in 5 Code Tools, One Click",
    summary: "No-tracking Chrome and Firefox extension that opens any GitHub repository in five developer tools in a single click.",
    group: "For developers",
    price: "ZAR 124.20",
    image: "/builds/gumroad-peiebk.webp",
  },
  {
    slug: "zmbcgg",
    title: "Next.js + Paystack in a Weekend: Mini-Course with Starter & Solution Repos",
    summary: "Build a working rand checkout with verified webhooks and clean receipts in a weekend, with starter and finished repositories included.",
    group: "For developers",
    price: "ZAR 390.33",
  },
  {
    slug: "epcyzi",
    title: "Understand Any GitHub Repo in 1 Hour (PDF Guide + Worksheet)",
    summary: "A repeatable 60-minute routine to read an unfamiliar codebase fast, with a worked example and printable audit worksheet.",
    group: "For developers",
    price: "ZAR 141.94",
  },
  {
    slug: "xkpfxn",
    title: "Audit Pitch Swipe File for Developers: 20 Honest Outreach Templates + Sample Report",
    summary: "Twenty honest outreach templates across email, LinkedIn, and follow-ups, plus a sample 1-page codebase audit report.",
    group: "For developers",
    price: "ZAR 177.42",
  },
  {
    slug: "muxhya",
    title: "Rebuild Open Source for a Niche: Licence-Safe Product Playbook (PDF + Templates)",
    summary: "A 12-page playbook on turning proven open-source projects into niche products legally, with a licence map and 5 decision templates.",
    group: "For developers",
    price: "ZAR 195.17",
  },
  {
    slug: "nitvvr",
    title: "What to Build, Issue #1 (Oct 2026): GitHub Trends & 18 Repos to Watch",
    summary: "A 4-page report on 6 developer trends with build ideas, plus a watchlist of 18 GitHub repositories and the data behind every number.",
    group: "For developers",
    price: "ZAR 124.20",
  },
  {
    slug: "uqdhtv",
    title: "ShipCheck: Stop Asset Rejections. Check a Whole Folder of .blend Files in One Click",
    summary: "One-click preflight for Blender 4.2+: find the problems that get assets rejected, safe-fix them, and check a whole folder into one report.",
    group: "For developers",
    price: "ZAR 337.11",
  },
  {
    slug: "zthdq",
    title: "Salon Analytics Dashboard",
    summary: "Responsive salon dashboard template tracking 6 KPIs, weekly and monthly revenue, top services, stylists, channels, and busy hours.",
    group: "Salon kits",
    price: "ZAR 514.53",
  },
  {
    slug: "xkjtv",
    title: "Salon Social Media Kit: 30 Editable Post & Story Designs + 60 Captions + 30-Day Plan",
    summary: "Editable post and story templates for hair and beauty salons, with a 60-caption bank, hashtag sets, and a 30-day posting plan.",
    group: "Salon kits",
    price: "ZAR 177.42",
  },
  {
    slug: "qukmrb",
    title: "SA Salon Business Bundle",
    summary: "Booking site, WhatsApp booking with deposits, analytics dashboard, and a month of social content, all for one salon client.",
    group: "Salon kits",
    price: "ZAR 1,401.65",
  },
  {
    slug: "juszd",
    title: "Freelance Dev Client-Getter Bundle",
    summary: "Read a repository fast, score it, and pitch the audit to the client honestly.",
    group: "Bundles",
    price: "ZAR 443.56",
  },
  {
    slug: "luxli",
    title: "Build & Sell in SA Bundle",
    summary: "Find what to build, stay licence-safe, take rand payments, and model your numbers.",
    group: "Bundles",
    price: "ZAR 691.95",
  },
];
