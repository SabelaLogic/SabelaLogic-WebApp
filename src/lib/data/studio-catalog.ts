import { CLIENT_BUILDS, type ClientBuild } from "./clients";
import { SERVICES, SLA } from "./site-content";

export type WorkCategory = "All" | "Finance" | "Beauty & Salon" | "IT & Retail";

export interface ShowroomClient extends ClientBuild {
  category: Exclude<WorkCategory, "All">;
  outcomeMetric: string;
  year: string;
}

export const SHOWROOM_CLIENTS: ShowroomClient[] = [
  {
    ...CLIENT_BUILDS[0],
    category: "Finance",
    outcomeMetric: "Instant repayment calculator & online intake",
    year: "2026",
  },
  {
    ...CLIENT_BUILDS[1],
    category: "Beauty & Salon",
    outcomeMetric: "Lookbook showcase & one-tap chair booking",
    year: "2026",
  },
  {
    ...CLIENT_BUILDS[2],
    category: "Beauty & Salon",
    outcomeMetric: "12-service price menu & direct WhatsApp bookings",
    year: "2026",
  },
  {
    ...CLIENT_BUILDS[3],
    category: "IT & Retail",
    outcomeMetric: "Symptom triage & live bench-hours status",
    year: "2026",
  },
];

export interface FlagshipOutcome {
  id: string;
  tag: string;
  name: string;
  status: "LIVE" | "SHIPPING" | "IN BUILD";
  tone: string;
  challenge: string;
  outcome: string;
  href?: string;
  cta?: string;
}

export const FLAGSHIP_OUTCOMES: FlagshipOutcome[] = [
  {
    id: "autoshow",
    tag: "CASE 01 · AUTOMOTIVE",
    name: "AutoShow Dealer OS",
    status: "LIVE",
    tone: "#e04a3a",
    challenge:
      "A working Bloemfontein dealership needed real-time showroom inventory that could be updated straight from the lot on a phone.",
    outcome:
      "Live vehicle stock, transparent pricing, on-site photography, and instant WhatsApp enquiries — managed without waiting on an agency.",
    href: "https://autoshowbloemfontein.co.za",
    cta: "Visit Live Showroom",
  },
  {
    id: "redeemed-rising",
    tag: "CASE 02 · LIVE EVENTS",
    name: "Redeemed & Rising Awards",
    status: "SHIPPING",
    tone: "#f2a93b",
    challenge:
      "A multi-conference annual awards programme needed nominations, verified voting, and secure online payments before event night.",
    outcome:
      "End-to-end attendee flow across seven conferences and twelve categories with live tallies and instant payment confirmation.",
  },
  {
    id: "sabela-estates",
    tag: "CASE 03 · PROPERTY",
    name: "Sabela Estates — Founding Twenty",
    status: "IN BUILD",
    tone: "#34d399",
    challenge:
      "Property agencies needed a clean single-tier agent referral programme paired with a daily property and 360° tour workspace.",
    outcome:
      "Structured milestone rewards, agent command centre, and immersive listing tours designed for South African real estate teams.",
  },
];

export interface SystemEngine {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  accent: string;
}

export const SYSTEM_ENGINES: SystemEngine[] = [
  {
    id: "capture",
    index: "01",
    title: "Capture",
    subtitle: "First impressions that convert at 11 PM",
    description:
      "Bespoke websites and digital showrooms designed to turn mobile visitors into qualified enquiries without phone tag.",
    capabilities: [
      "Editorial brand websites & interactive lookbooks",
      "Local South African search & Google Business setup",
      "Fast mobile-first journeys built for real handsets",
    ],
    accent: "#e04a3a",
  },
  {
    id: "convert",
    index: "02",
    title: "Convert",
    subtitle: "Instant answers & structured bookings",
    description:
      "Guided booking flows, calculators, and WhatsApp concierges that answer questions and qualify leads automatically.",
    capabilities: [
      "24/7 WhatsApp enquiry routing & missed-call recovery",
      "Online appointment scheduling with automated reminders",
      "Live quote calculators & service menus",
    ],
    accent: "#f2a93b",
  },
  {
    id: "deliver",
    index: "03",
    title: "Deliver",
    subtitle: "Private workspaces & live operations",
    description:
      "Custom client portals and internal dashboards so your team and your clients always know what is happening next.",
    capabilities: [
      "Private client portals with milestone sign-off",
      "Inventory, order, and job-tracking dashboards",
      "Phone-friendly admin controls you own outright",
    ],
    accent: "#34d399",
  },
  {
    id: "collect",
    index: "04",
    title: "Collect",
    subtitle: "Frictionless South African payments",
    description:
      "Deposits, invoices, subscriptions, and online checkouts wired directly into trusted South African payment gateways.",
    capabilities: [
      "Paystack, PayFast & Yoco instant ZAR checkout",
      "Automated deposit links inside quotes",
      "Clean digital receipts & payment reconciliation",
    ],
    accent: "#e04a3a",
  },
  {
    id: "retain",
    index: "05",
    title: "Retain",
    subtitle: "Systems that keep customers coming back",
    description:
      "Automated follow-ups, review requests, and recurring reminders that turn once-off buyers into repeat clients.",
    capabilities: [
      "Post-service WhatsApp & email follow-up loops",
      "Google review prompts for local visibility",
      "Ongoing care with same-day support",
    ],
    accent: "#f2a93b",
  },
];

export const SA_SPECIALTIES = [
  {
    href: "/services/web-development-bloemfontein",
    eyebrow: "LOCAL STUDIO",
    title: "Web Development Bloemfontein",
    summary: "Fast, conversion-focused websites and digital showrooms built in Bloemfontein for Free State businesses.",
  },
  {
    href: "/services/app-development-south-africa",
    eyebrow: "CUSTOM PRODUCTS",
    title: "App Development South Africa",
    summary: "Full web applications, client portals, booking platforms, and ZAR payment systems shipped in days.",
  },
  {
    href: "/services/software-and-automation-south-africa",
    eyebrow: "OPERATIONS",
    title: "Software & Automation South Africa",
    summary: "WhatsApp pipelines, automated follow-ups, and custom business software that removes manual admin.",
  },
];

export { SERVICES, SLA };
