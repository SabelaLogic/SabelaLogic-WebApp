export type ConfiguratorModuleId =
  | "website"
  | "whatsapp-bot"
  | "bookings"
  | "paystack"
  | "portal"
  | "local-seo";

export type IndustryPresetId = "salon" | "lender" | "auto" | "service" | "custom";

export interface ConfiguratorModule {
  id: ConfiguratorModuleId;
  name: string;
  shortLabel: string;
  outcome: string;
  priceZar: number;
  days: number;
  accent: "signal" | "emerald" | "amber";
  defaultOn?: boolean;
  /** Node position on the 560x320 SVG system map */
  mapX: number;
  mapY: number;
  /** Flow role label shown under active node */
  flowTag: string;
}

export interface IndustryPreset {
  id: IndustryPresetId;
  label: string;
  tagline: string;
  modules: ConfiguratorModuleId[];
}

export const KICKOFF_FEE_ZAR = 1200;

export const CONFIGURATOR_MODULES: readonly ConfiguratorModule[] = [
  {
    id: "website",
    name: "Custom Business Website",
    shortLabel: "Brand Website",
    outcome: "Mobile-first brand site built to win trust on sight",
    priceZar: 6500,
    days: 2,
    accent: "signal",
    defaultOn: true,
    mapX: 112,
    mapY: 72,
    flowTag: "CAPTURE",
  },
  {
    id: "whatsapp-bot",
    name: "WhatsApp Bot & Missed-Call Recovery",
    shortLabel: "WhatsApp Bot",
    outcome: "Instant WhatsApp follow-up so missed enquiries never go cold",
    priceZar: 3500,
    days: 2,
    accent: "emerald",
    mapX: 448,
    mapY: 72,
    flowTag: "RESPOND",
  },
  {
    id: "bookings",
    name: "Online Bookings & Reminders",
    shortLabel: "Bookings",
    outcome: "Self-service appointment scheduling with automated reminders",
    priceZar: 3000,
    days: 2,
    accent: "amber",
    mapX: 84,
    mapY: 168,
    flowTag: "SCHEDULE",
  },
  {
    id: "paystack",
    name: "Paystack Online Checkout & Deposits",
    shortLabel: "Paystack ZAR",
    outcome: "Accept card, EFT and instant ZAR deposits online",
    priceZar: 3500,
    days: 2,
    accent: "emerald",
    mapX: 476,
    mapY: 168,
    flowTag: "COLLECT",
  },
  {
    id: "portal",
    name: "Client Portal & Admin Dashboard",
    shortLabel: "Client Portal",
    outcome: "Private login workspace to track milestones, files and invoices",
    priceZar: 5500,
    days: 3,
    accent: "signal",
    mapX: 126,
    mapY: 256,
    flowTag: "DELIVER",
  },
  {
    id: "local-seo",
    name: "Local SEO & Google Business Profile Pack",
    shortLabel: "Google & SEO",
    outcome: "Structured search setup so local customers find you on Google",
    priceZar: 2500,
    days: 1,
    accent: "amber",
    mapX: 434,
    mapY: 256,
    flowTag: "DISCOVER",
  },
] as const;

export const MODULE_BY_ID = new Map<ConfiguratorModuleId, ConfiguratorModule>(
  CONFIGURATOR_MODULES.map((m) => [m.id, m]),
);

export const INDUSTRY_PRESETS: readonly IndustryPreset[] = [
  {
    id: "salon",
    label: "Salon / Beauty Studio",
    tagline: "Fill chairs automatically with online bookings & WhatsApp reminders",
    modules: ["website", "whatsapp-bot", "bookings", "local-seo"],
  },
  {
    id: "lender",
    label: "Lender / Finance",
    tagline: "Structured client intake, WhatsApp follow-up & private client portal",
    modules: ["website", "whatsapp-bot", "portal", "local-seo"],
  },
  {
    id: "auto",
    label: "Auto Dealer",
    tagline: "Showcase stock, capture test-drive bookings & answer enquiries fast",
    modules: ["website", "whatsapp-bot", "bookings", "local-seo"],
  },
  {
    id: "service",
    label: "Local Service / Repair",
    tagline: "Win local Google searches and collect job deposits online",
    modules: ["website", "whatsapp-bot", "paystack", "local-seo"],
  },
  {
    id: "custom",
    label: "Custom Build",
    tagline: "Start with a clean foundation and toggle only what you need",
    modules: ["website"],
  },
] as const;

export interface RoadmapPhase {
  step: string;
  title: string;
  window: string;
  summary: string;
  sharePct: number;
}

export interface ConfiguratorSummary {
  modules: ConfiguratorModule[];
  totalZar: number;
  kickoffZar: number;
  totalDays: number;
  timelineLabel: string;
  phases: RoadmapPhase[];
}

export function sanitizeModuleIds(input: unknown): ConfiguratorModuleId[] {
  if (!Array.isArray(input)) return ["website"];
  const seen = new Set<ConfiguratorModuleId>();
  const out: ConfiguratorModuleId[] = [];
  for (const raw of input) {
    if (typeof raw === "string" && MODULE_BY_ID.has(raw as ConfiguratorModuleId)) {
      const id = raw as ConfiguratorModuleId;
      if (!seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
  }
  return out;
}

export function computeConfiguratorSummary(moduleIds: readonly ConfiguratorModuleId[]): ConfiguratorSummary {
  const modules = moduleIds
    .map((id) => MODULE_BY_ID.get(id))
    .filter((m): m is ConfiguratorModule => Boolean(m));

  const totalZar = modules.reduce((sum, m) => sum + m.priceZar, 0);
  const rawDays = modules.reduce((sum, m) => sum + m.days, 0);

  let timelineLabel = "48 hours";
  if (rawDays === 0) {
    timelineLabel = "Select a module";
  } else if (rawDays <= 2) {
    timelineLabel = "48 hours";
  } else if (rawDays <= 4) {
    timelineLabel = "3–4 days";
  } else if (rawDays <= 6) {
    timelineLabel = "4–6 days";
  } else if (rawDays <= 9) {
    timelineLabel = "6–9 days";
  } else {
    timelineLabel = "8–12 days";
  }

  const scopeDays = Math.max(1, Math.round(rawDays * 0.2));
  const launchDays = Math.max(1, Math.round(rawDays * 0.2));
  const buildDays = Math.max(1, rawDays - scopeDays - launchDays);
  const totalForShare = Math.max(1, scopeDays + buildDays + launchDays);

  const selectedNames = modules.map((m) => m.shortLabel);
  const buildDesc =
    selectedNames.length > 0
      ? `Build and connect ${selectedNames.join(", ")} on your live preview link.`
      : "Choose at least one module to map your build phases.";

  const phases: RoadmapPhase[] = [
    {
      step: "01",
      title: "Scope & Brand Setup",
      window: rawDays <= 2 ? "Day 1 AM" : `Day 1${scopeDays > 1 ? `–${scopeDays}` : ""}`,
      summary: "Confirm your brand colours, domain, copy and WhatsApp routing inside your client workspace.",
      sharePct: Math.round((scopeDays / totalForShare) * 100),
    },
    {
      step: "02",
      title: "Core System Build",
      window:
        rawDays <= 2
          ? "Day 1 PM – Day 2"
          : `Day ${scopeDays + 1}–${scopeDays + buildDays}`,
      summary: buildDesc,
      sharePct: Math.round((buildDays / totalForShare) * 100),
    },
    {
      step: "03",
      title: "Launch & Handover",
      window: rawDays <= 2 ? "Hour 48" : `Day ${scopeDays + buildDays + 1}–${Math.max(rawDays, scopeDays + buildDays + 1)}`,
      summary: "End-to-end phone & desktop checks, domain go-live, and a quick WhatsApp walkthrough.",
      sharePct: Math.max(15, 100 - Math.round((scopeDays / totalForShare) * 100) - Math.round((buildDays / totalForShare) * 100)),
    },
  ];

  return {
    modules,
    totalZar,
    kickoffZar: KICKOFF_FEE_ZAR,
    totalDays: rawDays,
    timelineLabel,
    phases,
  };
}

export function formatZar(amount: number): string {
  return "R" + Math.round(amount).toLocaleString("en-ZA");
}
