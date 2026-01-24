/**
 * MCP server configurations for the pipeline agent
 */

import type { PipelineOptions } from "./types";

/**
 * MCP server configurations
 * These connect the agent to external services for web scraping and search
 */
export function getMcpServers() {
  const servers: Record<string, {
    type?: "stdio";
    command: string;
    args?: string[];
    env?: Record<string, string>;
  }> = {};

  // Firecrawl for web scraping
  if (process.env.FIRECRAWL_API_KEY) {
    servers["firecrawl"] = {
      command: "npx",
      args: ["-y", "@anthropic-ai/firecrawl-mcp@latest"],
      env: {
        FIRECRAWL_API_KEY: process.env.FIRECRAWL_API_KEY,
      },
    };
  }

  // Brave Search for web search
  if (process.env.BRAVE_API_KEY) {
    servers["brave-search"] = {
      command: "npx",
      args: ["-y", "@anthropic-ai/brave-search-mcp@latest"],
      env: {
        BRAVE_API_KEY: process.env.BRAVE_API_KEY,
      },
    };
  }

  return servers;
}

/**
 * Tools the agent is allowed to use
 */
export const ALLOWED_TOOLS = [
  // File operations
  "Read",
  "Write",
  "Edit",
  "Glob",
  "Grep",
  // Bash for git operations
  "Bash",
  // Web capabilities
  "WebSearch",
  "WebFetch",
  // MCP tools (added dynamically based on available servers)
  "mcp__firecrawl__*",
  "mcp__brave-search__*",
];

/**
 * Default pipeline options
 */
export const DEFAULT_OPTIONS: PipelineOptions = {
  mode: "deals",
  skipResearch: false,
  skipPublish: false,
  dryRun: false,
  maxBudgetUsd: 5.0,
  maxTurnsPerPhase: 50,
};

/**
 * Working directory for the pipeline
 */
export const PROJECT_ROOT = process.cwd();
