import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { WorkShowroom } from "@/components/studio/WorkShowroom";
import { breadcrumbJsonLd, pageMetadata, workPortfolioJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FLAGSHIP_OUTCOMES, SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { PROJECTS } from "@/lib/data/projects";
import {
  HARVEY_ROAD_BUILD,
  JOURNEY_VISUALIZER_SHOWCASE,
  LECTURE_VIDEO_SYSTEM,
} from "@/lib/data/portfolio-builds";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Client Work, Live Systems & Portfolio of Builds | SabelaLogic",
  description:
    "Explore live South African websites, Harvey Road auto intake, Journey Visualizer, booking platforms, and custom software builds from Bloemfontein.",
});

export default function WorkPage() {
  const portfolioItems = [
    ...SHOWROOM_CLIENTS.map((c) => ({
      name: c.name,
      description: c.summary,
      url: c.url,
      category: c.category,
    })),
    ...FLAGSHIP_OUTCOMES.map((f) => ({
      name: f.name,
      description: f.outcome,
      url: f.href,
      category: f.tag,
    })),
    {
      name: HARVEY_ROAD_BUILD.name,
      description: HARVEY_ROAD_BUILD.solution,
      category: HARVEY_ROAD_BUILD.tag,
    },
    {
      name: JOURNEY_VISUALIZER_SHOWCASE.name,
      description: JOURNEY_VISUALIZER_SHOWCASE.summary,
      category: JOURNEY_VISUALIZER_SHOWCASE.tag,
    },
    {
      name: LECTURE_VIDEO_SYSTEM.name,
      description: LECTURE_VIDEO_SYSTEM.summary,
      category: LECTURE_VIDEO_SYSTEM.tag,
    },
    ...PROJECTS.filter(
      (p) => !["AutoShow Dealer OS", "Redeemed & Rising Awards", "Sabela Estates"].includes(p.name),
    ).map((p) => ({
      name: p.name,
      description: p.summary,
      url: p.href,
      category: p.kind,
    })),
  ];

  return (
    <div className="min-h-screen bg-ink text-bone">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <JsonLd data={workPortfolioJsonLd(portfolioItems)} />
      <Nav />
      <main id="main-content">
        <WorkShowroom />
      </main>
      <Footer />
    </div>
  );
}
