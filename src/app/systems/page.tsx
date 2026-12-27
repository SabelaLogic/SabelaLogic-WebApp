import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { SystemsStudio } from "@/components/studio/SystemsStudio";
import { breadcrumbJsonLd, pageMetadata, systemsCatalogJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AI_AGENT_PHASES, DEPLOYMENT_MODELS } from "@/lib/data/portfolio-builds";
import { SERVICES } from "@/lib/data/studio-catalog";

export const metadata: Metadata = pageMetadata({
  path: "/systems",
  title: "Foundation First, 20 AI Agents & ZAR Pricing | SabelaLogic",
  description:
    "Fix the 5 revenue leaks with Foundation First infrastructure, 20 specialist AI agent automations across 5 phases, 42-industry playbook, and clear ZAR pricing.",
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
      <Nav />
      <main id="main-content">
        <SystemsStudio />
      </main>
      <Footer />
    </div>
  );
}
