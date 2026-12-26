import { NextResponse } from "next/server";
import { SA_SPECIALTIES, SERVICES, SLA, SYSTEM_ENGINES } from "@/lib/data/studio-catalog";
import { CONFIGURATOR_MODULES, INDUSTRY_PRESETS } from "@/lib/data/configurator-modules";

export async function GET() {
  return NextResponse.json(
    {
      engines: SYSTEM_ENGINES,
      tiers: SERVICES,
      turnaround: SLA,
      specialties: SA_SPECIALTIES,
      moduleCount: CONFIGURATOR_MODULES.length,
      presetCount: INDUSTRY_PRESETS.length,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=300",
      },
    },
  );
}
