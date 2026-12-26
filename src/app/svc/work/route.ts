import { NextResponse } from "next/server";
import { FLAGSHIP_OUTCOMES, SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { getDb } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "All";

  const filteredClients =
    category === "All"
      ? SHOWROOM_CLIENTS
      : SHOWROOM_CLIENTS.filter((c) => c.category.toLowerCase() === category.toLowerCase());

  let activePortalProjects = 0;
  try {
    const db = await getDb();
    if (db) {
      const row = await db.prepare("SELECT COUNT(*) as count FROM projects").first<{ count: number }>();
      activePortalProjects = Number(row?.count ?? 0);
    }
  } catch {
    // Graceful fallback when local dev DB isn't seeded
  }

  return NextResponse.json(
    {
      category,
      categories: ["All", "Finance", "Beauty & Salon", "IT & Retail"],
      clients: filteredClients,
      flagships: FLAGSHIP_OUTCOMES,
      stats: {
        liveClientShowcases: SHOWROOM_CLIENTS.length,
        activePortalProjects,
      },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=300",
      },
    },
  );
}
