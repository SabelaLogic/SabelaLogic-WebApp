export interface ClientBuild {
  id: string;
  name: string;
  url: string;
  urlLabel: string;
  accent: string;
  accentSoft: string;
  industry: string;
  location: string;
  headline: string;
  oneLiner: string;
  summary: string;
  highlights: string[];
  desktopImage: string;
  mobileImage: string;
}

export const CLIENT_BUILDS: ClientBuild[] = [
  {
    id: "ixololwethu",
    name: "Ixololwethu Solutions",
    url: "https://ixololwethu.pages.dev",
    urlLabel: "ixololwethu.pages.dev",
    accent: "#085A2B",
    accentSoft: "#9EE04E",
    industry: "Digital Lending Platform",
    location: "South Africa · NCRCP23785",
    headline: "Personal & Business Lending, Built for Clarity",
    oneLiner:
      "Online lending platform with a live loan calculator, 1, 3, and 5-month repayment terms, and a dedicated requirements checklist.",
    summary:
      "A calm, trustworthy digital lending experience for an NCR-registered South African credit provider. Borrowers estimate personal or business repayments in seconds, review exact document requirements upfront, and start their application online or on WhatsApp.",
    highlights: ["Live Loan Calculator", "1, 3 & 5-Month Terms", "Online Requirements Checklist"],
    desktopImage: "/clients/ixololwethu-desktop.webp",
    mobileImage: "/clients/ixololwethu-mobile.webp",
  },
  {
    id: "after8",
    name: "After 8 Hair Salon",
    url: "https://after8hairstudio.pages.dev",
    urlLabel: "after8hairstudio.pages.dev",
    accent: "#E6C38D",
    accentSoft: "#E6C38D",
    industry: "Bloemfontein Hair Studio",
    location: "Bloemfontein Central",
    headline: "Hair, Nails & Make-Up Sanctuary",
    oneLiner:
      "Editorial salon showcase with a monochrome-to-colour client lookbook, full service menus, and instant WhatsApp booking.",
    summary:
      "Designed to match the atmosphere of Bloemfontein’s After 8 studio. Clients browse dedicated female and male styling menus, explore the lookbook in monochrome or full colour, and book their chair directly on WhatsApp.",
    highlights: ["Editorial Lookbook", "Dedicated Service Menus", "Instant WhatsApp Booking"],
    desktopImage: "/clients/after8-desktop.webp",
    mobileImage: "/clients/after8-mobile.webp",
  },
  {
    id: "ponza",
    name: "Ponza The Stylist",
    url: "https://ponzathestylist.pages.dev",
    urlLabel: "ponzathestylist.pages.dev",
    accent: "#D95D6A",
    accentSoft: "#E8B960",
    industry: "Personal Stylist & Beauty Brand",
    location: "Bloemfontein",
    headline: "Personal Hair Braiding & Eyelash Studio",
    oneLiner:
      "Warm personal beauty showcase with a 12-service style and price menu, curated portfolio gallery, and direct WhatsApp booking.",
    summary:
      "A boutique digital home crafted for Moipone (Ponza The Stylist). Visitors explore 12 signature braiding and lash styles with clear pricing, view real client transformations, and reserve their next appointment in one tap.",
    highlights: ["12-Service Price Menu", "Curated Style Gallery", "Direct WhatsApp Booking"],
    desktopImage: "/clients/ponza-desktop.webp",
    mobileImage: "/clients/ponza-mobile.webp",
  },
  {
    id: "smtd",
    name: "SMTD PC Solution",
    url: "https://smtd-pc.pages.dev",
    urlLabel: "smtd-pc.pages.dev",
    accent: "#6AE033",
    accentSoft: "#6AE033",
    industry: "Bloemfontein Laptop Repair Studio",
    location: "Bloemfontein Central",
    headline: "Fast, Honest Laptop Repairs & Upgrades",
    oneLiner:
      "Certified laptop repair studio with quick symptom triage, live shop-hours status, and instant WhatsApp diagnostics.",
    summary:
      "Built for Bloemfontein’s certified hardware specialists trading as Xtreme IT Solutions. Customers pinpoint their laptop issue immediately, see live open/closed hours, and message the bench directly on WhatsApp for fast turnaround.",
    highlights: ["Quick Symptom Triage", "Live Shop-Hours Status", "Instant WhatsApp Diagnostics"],
    desktopImage: "/clients/smtd-desktop.webp",
    mobileImage: "/clients/smtd-mobile.webp",
  },
];
