import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { SystemsStudio } from "@/components/studio/SystemsStudio";
import { breadcrumbJsonLd, gamesAndAppsJsonLd, pageMetadata, systemsCatalogJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AI_AGENT_PHASES, DEPLOYMENT_MODELS, SYSTEM_PRODUCT_BUILDS } from "@/lib/data/portfolio-builds";
import { SERVICES } from "@/lib/data/studio-catalog";

export const metadata: Metadata = pageMetadata({
  path: "/systems",
  title: "20 AI Agents, Live Product Suite & ZAR Pricing | SabelaLogic",
  description:
    "Fix the 5 revenue leaks with Foundation First infrastructure, 20 AI agent automations, transparent ZAR pricing, and live apps including ShiftSmart, LLM Council, Sabela Flow and Sabela Studio.",
});

export default function SystemsPage() {
  const catalogItems = [
    ...AI_AGENT_PHASES.map((ph) => ({
      name: `${ph.title} Phase (${ph.range})`,
      description: `${ph.outcome} Includes: ${ph.agents.map((a) => a.name).join(", ")}.`,
    })),
    ...DEPLOYMENT_MODELS.map((m) => ({
      name: m.model,
      description: m.bestFor,
      priceLabel: m.pricing,
    })),
    ...SERVICES.map((s) => ({
      name: s.name,
      description: s.body,
      priceLabel: `${s.price} (${s.time})`,
    })),
  ];

  return (
    <div className="min-h-screen bg-ink text-bone">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Systems", path: "/systems" },
        ])}
      />
      <JsonLd data={systemsCatalogJsonLd(catalogItems)} />
      <JsonLd
        data={gamesAndAppsJsonLd({
          pagePath: "/systems",
          listName: "SabelaLogic Live Operational Apps & Product Suite",
          apps: SYSTEM_PRODUCT_BUILDS.map((item) => ({
            id: `product-${item.id}`,
            name: item.name,
            description: item.summary,
            url: item.href,
            image: item.image,
            category: item.category,
          })),
        })}
      />
      <Nav />
      <main id="main-content">
        <SystemsStudio />
      </main>
      <Footer />
    </div>
  );
}
