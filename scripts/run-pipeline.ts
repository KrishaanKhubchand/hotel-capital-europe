#!/usr/bin/env npx tsx

/**
 * Standalone pipeline runner script
 *
 * Usage:
 *   npx tsx scripts/run-pipeline.ts                    # Run full pipeline (mixed mode)
 *   npx tsx scripts/run-pipeline.ts deals              # Run deals-only pipeline
 *   npx tsx scripts/run-pipeline.ts mixed --dry-run    # Dry run, no file changes
 *   npx tsx scripts/run-pipeline.ts --skip-research    # Skip research, use existing data
 *   npx tsx scripts/run-pipeline.ts --skip-publish     # Skip publishing, keep as drafts
 *   npx tsx scripts/run-pipeline.ts --skill research   # Run only research phase
 *   npx tsx scripts/run-pipeline.ts --skill write      # Run only write phase
 *   npx tsx scripts/run-pipeline.ts --skill publish    # Run only publish phase
 */

import { runPipeline, runSkill } from "../lib/agent/runner";
import type { PipelineMode, PipelineOptions } from "../lib/agent/types";

// Parse command line arguments
function parseArgs(): {
  mode: PipelineMode;
  skill: "research" | "write" | "publish" | "full";
  options: Partial<PipelineOptions>;
} {
  const args = process.argv.slice(2);

  let mode: PipelineMode = "mixed";
  let skill: "research" | "write" | "publish" | "full" = "full";
  const options: Partial<PipelineOptions> = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }

    if (arg === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    if (arg === "--skip-research") {
      options.skipResearch = true;
      continue;
    }

    if (arg === "--skip-publish") {
      options.skipPublish = true;
      continue;
    }

    if (arg === "--skill" && args[i + 1]) {
      const skillArg = args[i + 1];
      if (["research", "write", "publish"].includes(skillArg)) {
        skill = skillArg as "research" | "write" | "publish";
      } else {
        console.error(`Invalid skill: ${skillArg}`);
        process.exit(1);
      }
      i++;
      continue;
    }

    if (arg === "--max-budget" && args[i + 1]) {
      options.maxBudgetUsd = parseFloat(args[i + 1]);
      i++;
      continue;
    }

    if (arg === "--max-turns" && args[i + 1]) {
      options.maxTurnsPerPhase = parseInt(args[i + 1], 10);
      i++;
      continue;
    }

    // Positional argument: mode
    if (["deals", "news", "mixed"].includes(arg)) {
      mode = arg as PipelineMode;
      continue;
    }

    // Unknown argument
    if (arg.startsWith("--")) {
      console.error(`Unknown option: ${arg}`);
      process.exit(1);
    }
  }

  options.mode = mode;
  return { mode, skill, options };
}

function printHelp(): void {
  console.log(`
Tanzania Business Journal Pipeline Runner

Usage:
  npx tsx scripts/run-pipeline.ts [mode] [options]

Modes:
  deals       Research and write deal/fundraising articles only
  news        Research and write news articles only
  mixed       Research and write both deals and news (default)

Options:
  --skill <name>      Run single skill: research, write, or publish
  --skip-research     Skip research phase, use existing research file
  --skip-publish      Skip publish phase, keep articles as drafts
  --dry-run           Preview only, don't write any files
  --max-budget <n>    Maximum budget in USD (default: 5.0)
  --max-turns <n>     Maximum turns per phase (default: 50)
  --help, -h          Show this help message

Examples:
  npx tsx scripts/run-pipeline.ts                      # Full pipeline, mixed mode
  npx tsx scripts/run-pipeline.ts deals                # Deals only
  npx tsx scripts/run-pipeline.ts --skill research     # Research phase only
  npx tsx scripts/run-pipeline.ts mixed --dry-run      # Preview without changes

Environment Variables:
  ANTHROPIC_API_KEY   Required. Claude API key
  FIRECRAWL_API_KEY   Optional. Enables web scraping
  BRAVE_API_KEY       Optional. Enables Brave image search
`);
}

async function main(): Promise<void> {
  // Note: The Claude Agent SDK uses CLI authentication automatically
  // if you've logged in via `claude`. No API key needed in that case.
  // If ANTHROPIC_API_KEY is set, the SDK will use that instead.

  const { mode, skill, options } = parseArgs();

  console.log("\n" + "=".repeat(60));
  console.log("Tanzania Business Journal - Content Pipeline");
  console.log("=".repeat(60));
  console.log(`Mode: ${mode}`);
  console.log(`Skill: ${skill}`);
  console.log(`Options: ${JSON.stringify(options, null, 2)}`);
  console.log("=".repeat(60) + "\n");

  try {
    let result;

    if (skill === "full") {
      result = await runPipeline(options);
    } else {
      result = await runSkill(skill, mode, options);
    }

    // Output final result
    console.log("\n" + "=".repeat(60));
    console.log("RESULT");
    console.log("=".repeat(60));
    console.log(JSON.stringify(result, null, 2));

    // Exit with appropriate code
    if (result.success) {
      console.log("\n✓ Pipeline completed successfully\n");
      process.exit(0);
    } else {
      console.error("\n✗ Pipeline failed\n");
      process.exit(1);
    }
  } catch (error) {
    console.error("\nFatal error:", error);
    process.exit(1);
  }
}

main();
