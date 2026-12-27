import { NextResponse } from "next/server";
import { SA_SPECIALTIES, SERVICES, SLA, SYSTEM_ENGINES } from "@/lib/data/studio-catalog";
import {
  AI_AGENT_PHASES,
  DEPLOYMENT_MODELS,
  FOUNDATION_LEAKS,
  FOUNDATION_STACK,
  HOW_I_WORK_STEPS,
  ROI_PROOF_ROWS,
  SWIPE_VERTICALS,
} from "@/lib/data/portfolio-builds";

export async function GET() {
  return NextResponse.json(
    {
      engines: SYSTEM_ENGINES,
      foundationLeaks: FOUNDATION_LEAKS,
      foundationStack: FOUNDATION_STACK,
      agentPhases: AI_AGENT_PHASES,
      deploymentModels: DEPLOYMENT_MODELS,
      swipeVerticals: SWIPE_VERTICALS,
      roiProof: ROI_PROOF_ROWS,
      howIWork: HOW_I_WORK_STEPS,
      tiers: SERVICES,
      sla: SLA,
      specialties: SA_SPECIALTIES,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
      },
    },
  );
}
