import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { HomeGallery } from "@/components/studio/HomeGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { gamesAndAppsJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "SabelaLogic | Web, App, Branded Games & AI Automation in Bloemfontein",
  description:
    "Custom websites, web & mobile apps, branded games for businesses, and 20-agent WhatsApp automation built in Bloemfontein for South African businesses. Clear ZAR pricing.",
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <JsonLd
        data={gamesAndAppsJsonLd({
          pagePath: "/",
          listName: "SabelaLogic Spotlight Games & Live Products",
          games: [
            {
              id: "brand-blast",
              name: "Brand Blast",
              description: "Custom playable branded games for South African businesses, promos, and loyalty campaigns.",
              url: "https://brand-blast.pages.dev",
              image: "/builds/brand-blast.webp",
              genre: "Branded Business Game",
            },
          ],
          apps: [
            {
              id: "shiftsmart",
              name: "ShiftSmart",
              description: "Bolt and e-hailing driver earnings app mapping high-earning hours, best areas, and dead zones to avoid.",
              url: "https://shiftsmart.sabelalogic.workers.dev",
              image: "/builds/shiftsmart.webp",
              category: "UtilitiesApplication",
            },
            {
              id: "llm-council",
              name: "LLM Council",
              description: "Multi-model decision tool that stress-tests business and product ideas across five specialist perspectives.",
              url: "https://llm-council.sabelalogic.workers.dev",
              image: "/builds/llm-council.webp",
              category: "BusinessApplication",
            },
          ],
        })}
      />
      <Nav />
      <main id="main-content">
        <HomeGallery />
      </main>
      <Footer />
    </div>
  );
}
