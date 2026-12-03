import { NextResponse } from "next/server";
import {
  CompanyScale,
  EstimateRequest,
  generateEstimate,
  ServiceGoal,
  TimelinePreference,
} from "@/lib/cynbit-estimator";

const VALID_GOALS: ServiceGoal[] = [
  "ai-agents",
  "fullstack-saas",
  "cloud-devops",
  "growth-infra",
];
const VALID_SCALES: CompanyScale[] = ["startup", "growth", "enterprise"];
const VALID_TIMELINES: TimelinePreference[] = [
  "fast-track",
  "standard",
  "flexible",
];

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "Cynbit Interactive Scope & ROI Estimator API",
    version: "1.0.0",
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EstimateRequest>;

    if (!body.goal || !VALID_GOALS.includes(body.goal)) {
      return NextResponse.json(
        { error: "Invalid or missing service goal." },
        { status: 400 }
      );
    }

    if (!body.scale || !VALID_SCALES.includes(body.scale)) {
      return NextResponse.json(
        { error: "Invalid or missing company scale." },
        { status: 400 }
      );
    }

    if (!body.timeline || !VALID_TIMELINES.includes(body.timeline)) {
      return NextResponse.json(
        { error: "Invalid or missing timeline preference." },
        { status: 400 }
      );
    }

    const estimate = generateEstimate({
      goal: body.goal,
      scale: body.scale,
      timeline: body.timeline,
      companyName: body.companyName,
      notes: body.notes,
    });

    return NextResponse.json(estimate, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Malformed JSON request body." },
      { status: 400 }
    );
  }
}
