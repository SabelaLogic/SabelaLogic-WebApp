/** Digital products sold on the SabelaLogic Gumroad store. Titles and summaries are taken from the live Gumroad product pages (checked 26 Dec 2026). Prices are deliberately omitted because Gumroad lists them in USD and can change them. */
export interface GumroadProduct {
  slug: string;
  title: string;
  summary: string;
  group: "Payments & automation" | "For developers" | "Salon kits" | "Bundles";
}

export const GUMROAD_PRODUCTS: GumroadProduct[] = [
  {
    slug: "efgvub",
    title: "WhatsApp Booking + Paystack Deposits for WordPress (ZAR)",
    summary: "A WordPress plugin that takes an optional Paystack ZAR deposit, then sends the client to WhatsApp with a pre-filled booking message.",
    group: "Payments & automation",
  },
  {
    slug: "tuvtes",
    title: "n8n Lead Follow-up Pack: Consent-First WhatsApp & Sheets Workflows (POPIA notes)",
    summary: "Four connected n8n workflows that capture consented leads into Google Sheets, follow up with approved WhatsApp templates and handle replies and STOP requests.",
    group: "Payments & automation",
  },
  {
    slug: "zmbcgg",
    title: "Next.js + Paystack in a Weekend: Mini-Course with Starter & Solution Repos",
    summary: "A text-based mini-course: build a Next.js store that takes ZAR payments with Paystack, including verification and webhooks, over one weekend.",
    group: "Payments & automation",
  },
  {
    slug: "xkpfxn",
    title: "Audit Pitch Swipe File for Developers: 20 Honest Outreach Templates + Sample Report",
    summary: "A 12-page swipe file of audit-led pitches for web and code freelancers: cold emails, DMs, follow-ups, reply handlers and a sample one-page audit report.",
    group: "For developers",
  },
  {
    slug: "epcyzi",
    title: "Understand Any GitHub Repo in 1 Hour (PDF Guide + Worksheet)",
    summary: "An 11-page practical guide and fill-in worksheet for turning an unfamiliar codebase into a clear one-page brief in about an hour.",
    group: "For developers",
  },
  {
    slug: "muxhya",
    title: "Rebuild Open Source for a Niche: Licence-Safe Product Playbook (PDF + Templates)",
    summary: "A 12-page playbook on turning proven open-source projects into niche products legally, with a licence map and 5 decision templates.",
    group: "For developers",
  },
  {
    slug: "nitvvr",
    title: "What to Build, Issue #1 (Oct 2026): GitHub Trends & 18 Repos to Watch",
    summary: "A 4-page report on 6 developer trends with build ideas, plus a watchlist of 18 GitHub repos and the raw API data behind every number.",
    group: "For developers",
  },
  {
    slug: "uqdhtv",
    title: "ShipCheck: Stop Asset Rejections. Check a Whole Folder of .blend Files in One Click",
    summary: "One-click preflight for Blender 4.2+: find the problems that get assets rejected, safe-fix them, and check a whole folder of .blend files into one report.",
    group: "For developers",
  },
  {
    slug: "xkjtv",
    title: "Salon Social Media Kit: 30 Editable Post & Story Designs + 60 Captions + 30-Day Plan",
    summary: "Editable SVG post and story templates for hair and beauty salons, with a 60-caption bank, hashtag sets and a 30-day posting plan.",
    group: "Salon kits",
  },
  {
    slug: "qukmrb",
    title: "SA Salon Business Bundle",
    summary: "Booking site, WhatsApp booking with deposits, analytics dashboard and a month of social content, all for one salon client.",
    group: "Salon kits",
  },
  {
    slug: "juszd",
    title: "Freelance Dev Client-Getter Bundle",
    summary: "Read a repo fast, score it, and pitch the audit to the client honestly.",
    group: "Bundles",
  },
  {
    slug: "luxli",
    title: "Build & Sell in SA Bundle",
    summary: "Find what to build, stay licence-safe, take rand payments and model your numbers.",
    group: "Bundles",
  },
];
