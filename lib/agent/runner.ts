/**
 * Pipeline runner using Claude Agent SDK
 *
 * Orchestrates the deals pipeline by running skills in sequence:
 * 1. deals-research - Discover Tanzania business news and deals
 * 2. deals-writer - Generate articles from research
 * 3. article-publisher - Publish articles to the site
 */

import { query } from "@anthropic-ai/claude-agent-sdk";
import type {
  PipelineOptions,
  PipelineResult,
  PhaseResult,
  PipelineMode,
} from "./types";
import { getMcpServers, ALLOWED_TOOLS, DEFAULT_OPTIONS } from "./config";
import {
  getResearchPrompt,
  getWritePrompt,
  getPublishPrompt,
  getFullPipelinePrompt,
} from "./prompts";

/**
 * Run the complete content pipeline
 */
export async function runPipeline(
  options: Partial<PipelineOptions> = {}
): Promise<PipelineResult> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const startTime = Date.now();

  const result: PipelineResult = {
    success: false,
    phase: "research",
    articlesPublished: 0,
    articlesDrafted: 0,
    errors: [],
    totalCostUsd: 0,
    durationMs: 0,
  };

  console.log(`\n${"=".repeat(60)}`);
  console.log(`Tanzania Business Journal Pipeline`);
  console.log(`Mode: ${opts.mode} | Dry Run: ${opts.dryRun}`);
  console.log(`${"=".repeat(60)}\n`);

  try {
    // Phase 1: Research (unless skipped)
    if (!opts.skipResearch) {
      console.log("\n--- Phase 1: Research ---\n");
      const researchResult = await runPhase(
        "research",
        getResearchPrompt(opts.mode),
        opts
      );
      result.totalCostUsd += researchResult.costUsd;

      if (!researchResult.success) {
        result.errors.push(...researchResult.errors);
        result.durationMs = Date.now() - startTime;
        return result;
      }
      console.log(`Research phase completed. Cost: $${researchResult.costUsd.toFixed(4)}`);
    } else {
      console.log("\n--- Phase 1: Research (SKIPPED) ---\n");
    }

    // Phase 2: Write
    console.log("\n--- Phase 2: Write Articles ---\n");
    result.phase = "write";
    const writeResult = await runPhase("write", getWritePrompt(), opts);
    result.totalCostUsd += writeResult.costUsd;

    if (!writeResult.success) {
      result.errors.push(...writeResult.errors);
      result.durationMs = Date.now() - startTime;
      return result;
    }

    // Extract articles drafted count from output
    const draftedMatch = writeResult.output.match(/(\d+)\s*article/i);
    if (draftedMatch) {
      result.articlesDrafted = parseInt(draftedMatch[1], 10);
    }
    console.log(`Write phase completed. Articles drafted: ${result.articlesDrafted}. Cost: $${writeResult.costUsd.toFixed(4)}`);

    // Phase 3: Publish (unless skipped or dry run)
    if (!opts.skipPublish && !opts.dryRun) {
      console.log("\n--- Phase 3: Publish ---\n");
      result.phase = "publish";
      const publishResult = await runPhase("publish", getPublishPrompt(), opts);
      result.totalCostUsd += publishResult.costUsd;

      if (!publishResult.success) {
        result.errors.push(...publishResult.errors);
        result.durationMs = Date.now() - startTime;
        return result;
      }

      // Extract articles published count from output
      const publishedMatch = publishResult.output.match(/Published:\s*(\d+)/i);
      if (publishedMatch) {
        result.articlesPublished = parseInt(publishedMatch[1], 10);
      }
      console.log(`Publish phase completed. Articles published: ${result.articlesPublished}. Cost: $${publishResult.costUsd.toFixed(4)}`);
    } else {
      console.log("\n--- Phase 3: Publish (SKIPPED) ---\n");
    }

    result.phase = "complete";
    result.success = true;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    result.errors.push(errorMessage);
    console.error(`Pipeline error: ${errorMessage}`);
  }

  result.durationMs = Date.now() - startTime;

  console.log(`\n${"=".repeat(60)}`);
  console.log(`Pipeline Complete`);
  console.log(`Success: ${result.success}`);
  console.log(`Articles Drafted: ${result.articlesDrafted}`);
  console.log(`Articles Published: ${result.articlesPublished}`);
  console.log(`Total Cost: $${result.totalCostUsd.toFixed(4)}`);
  console.log(`Duration: ${(result.durationMs / 1000).toFixed(1)}s`);
  console.log(`${"=".repeat(60)}\n`);

  return result;
}

/**
 * Run a single phase of the pipeline
 */
async function runPhase(
  phaseName: string,
  prompt: string,
  opts: PipelineOptions
): Promise<PhaseResult> {
  const startTime = Date.now();
  const result: PhaseResult = {
    phase: phaseName as PipelineResult["phase"],
    success: false,
    output: "",
    errors: [],
    costUsd: 0,
    durationMs: 0,
  };

  try {
    const mcpServers = getMcpServers();
    let outputText = "";

    // Stream messages from the agent
    for await (const message of query({
      prompt,
      options: {
        // Permission mode: bypass for headless automation
        permissionMode: "bypassPermissions",
        allowDangerouslySkipPermissions: true,

        // Tool configuration
        allowedTools: ALLOWED_TOOLS,

        // MCP servers for web capabilities
        mcpServers,

        // Load project settings to access CLAUDE.md and skills
        settingSources: ["project"],

        // Use Claude Code's system prompt which understands skills
        systemPrompt: {
          type: "preset",
          preset: "claude_code",
        },

        // Cost and turn limits
        maxBudgetUsd: opts.maxBudgetUsd,
        maxTurns: opts.maxTurnsPerPhase,
      },
    })) {
      // Collect assistant text output
      if (message.type === "assistant" && message.message?.content) {
        for (const block of message.message.content) {
          if ("text" in block) {
            console.log(block.text);
            outputText += block.text + "\n";
          } else if ("name" in block) {
            // Tool call - log tool name
            console.log(`[Tool: ${block.name}]`);
          }
        }
      }

      // Handle result messages
      if (message.type === "result") {
        if (message.subtype === "success") {
          result.success = true;
          result.costUsd = message.total_cost_usd || 0;
          if (message.result) {
            outputText += message.result;
          }
        } else {
          // Error result
          result.success = false;
          if ("errors" in message && message.errors) {
            result.errors.push(...message.errors);
          }
          result.costUsd = message.total_cost_usd || 0;
        }
      }
    }

    result.output = outputText;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    result.errors.push(errorMessage);
    console.error(`Phase ${phaseName} error: ${errorMessage}`);
  }

  result.durationMs = Date.now() - startTime;
  return result;
}

/**
 * Run a single skill directly (for testing individual phases)
 */
export async function runSkill(
  skillName: "research" | "write" | "publish",
  mode: PipelineMode = "mixed",
  opts: Partial<PipelineOptions> = {}
): Promise<PhaseResult> {
  const options = { ...DEFAULT_OPTIONS, ...opts };

  let prompt: string;
  switch (skillName) {
    case "research":
      prompt = getResearchPrompt(mode);
      break;
    case "write":
      prompt = getWritePrompt();
      break;
    case "publish":
      prompt = getPublishPrompt();
      break;
  }

  return runPhase(skillName, prompt, options);
}
