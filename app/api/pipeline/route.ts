import { NextRequest, NextResponse } from "next/server";
import { runPipeline, runSkill } from "@/lib/agent/runner";
import type { PipelineMode, PipelineOptions } from "@/lib/agent/types";

// Allow up to 5 minutes for pipeline execution
export const maxDuration = 300;

/**
 * POST /api/pipeline
 *
 * Run the content pipeline programmatically.
 * Requires PIPELINE_SECRET for authentication.
 *
 * Body params:
 * - mode: "deals" | "news" | "mixed" (default: "mixed")
 * - skill: "research" | "write" | "publish" | "full" (default: "full")
 * - skipResearch: boolean (default: false)
 * - skipPublish: boolean (default: false)
 * - dryRun: boolean (default: false)
 */
export async function POST(request: NextRequest) {
  // Authenticate request
  const authHeader = request.headers.get("authorization");
  const expectedToken = process.env.PIPELINE_SECRET;

  if (!expectedToken) {
    return NextResponse.json(
      { error: "PIPELINE_SECRET not configured" },
      { status: 500 }
    );
  }

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Missing authorization header" },
      { status: 401 }
    );
  }

  const token = authHeader.replace("Bearer ", "");
  if (token !== expectedToken) {
    return NextResponse.json(
      { error: "Invalid authorization token" },
      { status: 401 }
    );
  }

  // Note: Claude Agent SDK uses CLI auth automatically if available
  // ANTHROPIC_API_KEY is optional when running locally with `claude` CLI auth

  try {
    const body = await request.json().catch(() => ({}));

    const mode: PipelineMode = body.mode || "mixed";
    const skill: string = body.skill || "full";

    const options: Partial<PipelineOptions> = {
      mode,
      skipResearch: Boolean(body.skipResearch),
      skipPublish: Boolean(body.skipPublish),
      dryRun: Boolean(body.dryRun),
      maxBudgetUsd: body.maxBudgetUsd || 5.0,
      maxTurnsPerPhase: body.maxTurnsPerPhase || 50,
    };

    console.log(`Pipeline API called: skill=${skill}, mode=${mode}`);

    // Run the appropriate skill(s)
    if (skill === "full") {
      const result = await runPipeline(options);
      return NextResponse.json(result);
    } else if (["research", "write", "publish"].includes(skill)) {
      const result = await runSkill(
        skill as "research" | "write" | "publish",
        mode,
        options
      );
      return NextResponse.json(result);
    } else {
      return NextResponse.json(
        { error: `Invalid skill: ${skill}. Use: research, write, publish, or full` },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Pipeline API error:", error);
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: message, success: false },
      { status: 500 }
    );
  }
}

/**
 * GET /api/pipeline
 *
 * Check pipeline status and configuration.
 */
export async function GET() {
  const hasApiKey = Boolean(process.env.ANTHROPIC_API_KEY);
  const hasFirecrawl = Boolean(process.env.FIRECRAWL_API_KEY);
  const hasBraveSearch = Boolean(process.env.BRAVE_API_KEY);
  const hasPipelineSecret = Boolean(process.env.PIPELINE_SECRET);

  return NextResponse.json({
    status: "ready",
    configured: {
      anthropic: hasApiKey, // Note: false is OK if using CLI auth
      firecrawl: hasFirecrawl,
      braveSearch: hasBraveSearch,
      pipelineSecret: hasPipelineSecret,
    },
    endpoints: {
      runPipeline: "POST /api/pipeline",
      checkStatus: "GET /api/pipeline",
    },
    usage: {
      headers: {
        "Authorization": "Bearer <PIPELINE_SECRET>",
        "Content-Type": "application/json",
      },
      body: {
        mode: "deals | news | mixed",
        skill: "research | write | publish | full",
        skipResearch: "boolean (optional)",
        skipPublish: "boolean (optional)",
        dryRun: "boolean (optional)",
      },
    },
  });
}
