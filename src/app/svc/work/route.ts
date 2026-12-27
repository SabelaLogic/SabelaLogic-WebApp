import { NextResponse } from "next/server";
import { FLAGSHIP_OUTCOMES, SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { PROJECTS } from "@/lib/data/projects";
import {
  HARVEY_ROAD_BUILD,
  JOURNEY_VISUALIZER_SHOWCASE,
  LECTURE_VIDEO_SYSTEM,
} from "@/lib/data/portfolio-builds";

export async function GET() {
  return NextResponse.json(
    {
      clients: SHOWROOM_CLIENTS,
      flagships: FLAGSHIP_OUTCOMES,
      harveyRoad: HARVEY_ROAD_BUILD,
      journeyVisualizer: JOURNEY_VISUALIZER_SHOWCASE,
      lectureSystem: LECTURE_VIDEO_SYSTEM,
      archive: PROJECTS,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
      },
    },
  );
}
