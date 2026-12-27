import type { Metadata } from "next";
import type { WorkshopTool } from "@/lib/data/workshop-tools";

/**
 * Single source of truth for absolute URLs. Everything SEO-facing (canonical,
 * sitemap, robots, Open Graph, JSON-LD) builds from this, so a future domain
 * move (e.g. to a .com) is a one-line change plus a 301 at Cloudflare.
 */
export const SITE_URL = "https://sabelalogic.co.za";
export const SITE_NAME = "SabelaLogic";
export const DEFAULT_OG_IMAGE = "/og/default";

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

/**
 * Builds a page's full metadata. Next.js merges `openGraph` and `twitter`
 * shallowly, so a page that sets either replaces the layout's object
 * entirely — this helper always emits the complete set.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  noIndex = false,
}: PageMetaInput): Metadata {
  const image = { url: ogImage, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      siteName: SITE_NAME,
      locale: "en_ZA",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function toolPath(tool: WorkshopTool): string {
  return `/workshop/${tool.slug}`;
}

export function toolMetadata(tool: WorkshopTool): Metadata {
  return pageMetadata({
    title: `${tool.seoTitle} | ${SITE_NAME}`,
    description: tool.seoDescription,
    path: toolPath(tool),
    ogImage: `/og/${tool.slug}`,
  });
}

export const BUSINESS_PHONE = "+27 66 147 2774";
export const BUSINESS_EMAIL = "lunga@sabelalogic.co.za";

/** Profiles that verifiably belong to SabelaLogic or its founder. */
export const SAME_AS = [
  "https://suite.sabelalogic.co.za/",
  "https://sabelalogic.gumroad.com",
  "https://github.com/SabelaLogic",
  "https://huggingface.co/SabelaLogic",
  "https://www.linkedin.com/in/lunga-xhamela",
];

const AREA_SERVED = [
  { "@type": "City", name: "Bloemfontein" },
  { "@type": "State", name: "Free State" },
  { "@type": "Country", name: "South Africa" },
];

/**
 * Site-wide business entity, aligned with a Bloemfontein service-area Google
 * Business Profile: same name, phone, email, locality and service area.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": SITE_URL + "/#organization",
        name: "SabelaLogic",
        alternateName: ["Sabela Logic", "SABELA.LOGIC"],
        url: absoluteUrl("/"),
        logo: absoluteUrl("/brand/lockup.png"),
        image: absoluteUrl("/brand/lockup.png"),
        description:
          "Web, app and software development studio run by Lunga Xhamela in Bloemfontein, Free State. Custom websites, web apps and business automation for South African businesses.",
        telephone: BUSINESS_PHONE,
        email: BUSINESS_EMAIL,
        foundingDate: "2024",
        founder: { "@id": SITE_URL + "/team#lunga" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bloemfontein",
          addressRegion: "Free State",
          addressCountry: "ZA",
        },
        areaServed: AREA_SERVED,
        priceRange: "ZAR",
        knowsAbout: [
          "Web Development",
          "App Development",
          "Software Development",
          "Business Automation",
          "WhatsApp Booking Systems",
          "Online Payment Integration",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: BUSINESS_PHONE,
          email: BUSINESS_EMAIL,
          areaServed: "ZA",
          availableLanguage: ["English"],
        },
        sameAs: SAME_AS,
      },
      {
        "@type": "Person",
        "@id": SITE_URL + "/team#lunga",
        name: "Lunga Xhamela",
        jobTitle: "Founder & Software Developer",
        url: absoluteUrl("/team"),
        worksFor: { "@id": SITE_URL + "/#organization" },
        sameAs: ["https://www.linkedin.com/in/lunga-xhamela"],
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        name: "SabelaLogic",
        alternateName: ["Sabela Logic", "SABELA.LOGIC"],
        url: absoluteUrl("/"),
        inLanguage: "en-ZA",
        publisher: { "@id": SITE_URL + "/#organization" },
      },
    ],
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList JSON-LD. Pass crumbs from Home down to the current page. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": SITE_URL + "/team#lunga",
    name: "Lunga Xhamela",
    jobTitle: "Founder & Software Developer",
    url: absoluteUrl("/team"),
    image: absoluteUrl("/team/lunga-portrait.webp"),
    description:
      "Founder of SabelaLogic, a web, app and software development studio in Bloemfontein, Free State, started in 2024.",
    worksFor: { "@id": SITE_URL + "/#organization" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bloemfontein",
      addressRegion: "Free State",
      addressCountry: "ZA",
    },
    knowsAbout: ["Web Development", "App Development", "Software Development", "Business Automation"],
    sameAs: ["https://www.linkedin.com/in/lunga-xhamela", "https://github.com/SabelaLogic"],
  };
}

export interface ServiceLdInput {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: { name: string; priceZar: number; path?: string }[];
}

/** Service JSON-LD (optionally with ZAR Offers) provided by the SabelaLogic business entity. */
export function serviceJsonLd({ name, description, path, serviceType, offers }: ServiceLdInput) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    name,
    description,
    url,
    serviceType,
    provider: { "@id": SITE_URL + "/#organization" },
    areaServed: AREA_SERVED,
    ...(offers && offers.length
      ? {
          offers: offers.map((o) => ({
            "@type": "Offer",
            name: o.name,
            price: String(o.priceZar),
            priceCurrency: "ZAR",
            url: absoluteUrl(o.path ?? path),
            availability: "https://schema.org/InStock",
          })),
        }
      : {}),
  };
}

/** CollectionPage + ItemList JSON-LD for index pages such as /workshop and /blog. */
export function collectionJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#collection",
    name: input.name,
    description: input.description,
    url,
    inLanguage: "en-ZA",
    isPartOf: { "@id": SITE_URL + "/#website" },
    publisher: { "@id": SITE_URL + "/#organization" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: absoluteUrl(it.path),
      })),
    },
  };
}

export function toolJsonLd(tool: WorkshopTool) {
  const url = absoluteUrl(toolPath(tool));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: tool.heading,
        url,
        description: tool.seoDescription,
        applicationCategory: tool.category,
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript and a modern web browser",
        isAccessibleForFree: true,
        featureList: tool.features,
        inLanguage: "en-ZA",
        image: absoluteUrl(`/og/${tool.slug}`),
        offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
        publisher: { "@id": `${SITE_URL}/#organization`, "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Workshop Tools", item: absoluteUrl("/workshop") },
          { "@type": "ListItem", position: 3, name: tool.name, item: url },
        ],
      },
    ],
  };
}

/** ItemList of CreativeWork items for /work matching visible builds. */
export function workPortfolioJsonLd(items: { name: string; description: string; url?: string; category?: string }[]) {
  const pageUrl = absoluteUrl("/work");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": pageUrl + "#portfolio",
    name: "SabelaLogic Client Work & Portfolio of Builds",
    url: pageUrl,
    inLanguage: "en-ZA",
    isPartOf: { "@id": SITE_URL + "/#website" },
    publisher: { "@id": SITE_URL + "/#organization" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "CreativeWork",
          name: it.name,
          description: it.description,
          ...(it.url ? { url: it.url } : {}),
          ...(it.category ? { genre: it.category } : {}),
          creator: { "@id": SITE_URL + "/#organization" },
        },
      })),
    },
  };
}

/** Service + OfferCatalog JSON-LD for /systems matching visible engines and ZAR models. */
export function systemsCatalogJsonLd(items: { name: string; description: string; priceLabel?: string }[]) {
  const pageUrl = absoluteUrl("/systems");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": pageUrl + "#systems",
    name: "SabelaLogic Business Automation Infrastructure & 20 AI Agents",
    description:
      "Foundation First infrastructure, 20 specialist AI agent automations across Capture, Convert, Deliver, Collect and Retain, and transparent ZAR deployment models for South African businesses.",
    url: pageUrl,
    serviceType: "Web, App, Software Development & Business Automation",
    provider: { "@id": SITE_URL + "/#organization" },
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SabelaLogic Systems & ZAR Deployment Models",
      itemListElement: items.map((it) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: it.name,
          description: it.description,
        },
        ...(it.priceLabel
          ? {
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "ZAR",
                description: it.priceLabel,
              },
            }
          : {}),
      })),
    },
  };
}


/** ItemList of VideoGame & SoftwareApplication items for branded games and live apps. */
export function gamesAndAppsJsonLd(input: {
  pagePath: string;
  listName: string;
  games?: { id: string; name: string; description: string; url?: string; image?: string; genre?: string }[];
  apps?: { id: string; name: string; description: string; url?: string; image?: string; category?: string }[];
}) {
  const base = absoluteUrl(input.pagePath);
  const items: Record<string, unknown>[] = [];
  for (const g of input.games ?? []) {
    items.push({
      "@type": "VideoGame",
      "@id": `${base}#game-${g.id}`,
      name: g.name,
      description: g.description,
      url: g.url || `${base}#game-${g.id}`,
      ...(g.image ? { image: absoluteUrl(g.image) } : {}),
      genre: g.genre || "Branded Casual Puzzle Game",
      gamePlatform: ["Web Browser", "Mobile Web"],
      playMode: "SinglePlayer",
      inLanguage: "en-ZA",
      author: { "@id": SITE_URL + "/#organization" },
      publisher: { "@id": SITE_URL + "/#organization" },
    });
  }
  for (const a of input.apps ?? []) {
    items.push({
      "@type": "SoftwareApplication",
      "@id": `${base}#${a.id}`,
      name: a.name,
      description: a.description,
      url: a.url || `${base}#${a.id}`,
      ...(a.image ? { image: absoluteUrl(a.image) } : {}),
      applicationCategory: a.category || "BusinessApplication",
      operatingSystem: "Web, Android",
      inLanguage: "en-ZA",
      author: { "@id": SITE_URL + "/#organization" },
      publisher: { "@id": SITE_URL + "/#organization" },
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": base + "#games-and-apps",
    name: input.listName,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item,
    })),
  };
}

/** ItemList of Product entries for the Gumroad digital store using real ZAR prices only. */
export function gumroadCatalogJsonLd(
  products: { slug: string; title: string; summary: string; group: string; price: string; image?: string }[],
  gumroadBase: string,
) {
  const pageUrl = absoluteUrl("/services");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": pageUrl + "#digital-products-list",
    name: "SabelaLogic Digital Products, Templates & Developer Tools (ZAR)",
    numberOfItems: products.length,
    itemListElement: products.map((p, idx) => {
      const numericPrice = p.price.replace(/[^0-9.]/g, "");
      const prodUrl = `${gumroadBase}${p.slug}`;
      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          "@id": `${pageUrl}#gumroad-${p.slug}`,
          name: p.title,
          description: p.summary,
          category: p.group,
          url: prodUrl,
          ...(p.image ? { image: absoluteUrl(p.image) } : {}),
          brand: { "@id": SITE_URL + "/#organization" },
          offers: {
            "@type": "Offer",
            price: numericPrice,
            priceCurrency: "ZAR",
            availability: "https://schema.org/InStock",
            url: prodUrl,
          },
        },
      };
    }),
  };
}

/** Serialises JSON-LD safely for a <script> tag (escapes `<` so content can't close the tag). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
