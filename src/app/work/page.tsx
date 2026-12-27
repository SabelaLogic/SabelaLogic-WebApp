import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { WorkShowroom } from "@/components/studio/WorkShowroom";
import { breadcrumbJsonLd, gamesAndAppsJsonLd, pageMetadata, workPortfolioJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FLAGSHIP_OUTCOMES, SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { PROJECTS } from "@/lib/data/projects";
import {
  BRANDED_GAMES,
  HARVEY_ROAD_BUILD,
  JOURNEY_VISUALIZER_SHOWCASE,
  LECTURE_VIDEO_SYSTEM,
} from "@/lib/data/portfolio-builds";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Client Work, Branded Games & Software Builds | SabelaLogic",
  description:
    "Explore live South African websites, custom branded mobile games (Brand Blast, Spaza Shelf Sort, Showroom Shuffle), ShiftSmart e-hailing driver app, and software builds from Bloemfontein.",
});

export default function WorkPage() {
  const archiveProjects = PROJECTS.filter(
    (p) => !["AutoShow Dealer OS", "Redeemed & Rising Awards", "Sabela Estates"].includes(p.name),
  );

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
    ...BRANDED_GAMES.map((g) => ({
      name: g.name,
      description: g.summary,
      url: g.href || `https://sabelalogic.co.za/work#game-${g.id}`,
      category: g.badge,
    })),
    ...archiveProjects.map((p) => ({
      name: p.name,
      description: p.summary,
      url: p.href,
      category: p.kind,
    })),
  ];

  const featuredApps = archiveProjects
    .filter((p) => Boolean(p.image))
    .map((p) => ({
      id: `build-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      name: p.name,
      description: p.summary,
      url: p.href?.startsWith("http") ? p.href : undefined,
      image: p.image,
      category: p.kind,
    }));

  return (
    <div className="min-h-screen bg-ink text-bone">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <JsonLd data={workPortfolioJsonLd(portfolioItems)} />
      <JsonLd
        data={gamesAndAppsJsonLd({
          pagePath: "/work",
          listName: "Branded Games & Custom Software Builds by SabelaLogic",
          games: BRANDED_GAMES.map((g) => ({
            id: g.id,
            name: g.name,
            description: g.summary,
            url: g.href,
            image: g.image,
            genre: g.badge,
          })),
          apps: featuredApps,
        })}
      />
      <Nav />
      <main id="main-content">
        <WorkShowroom />
      </main>
      <Footer />
    </div>
  );
}
