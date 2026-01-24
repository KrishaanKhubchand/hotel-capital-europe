/**
 * Claude Agent SDK Pipeline Module
 *
 * This module provides automation for the Tanzania Business Journal content pipeline
 * using the Claude Agent SDK.
 */

export { runPipeline, runSkill } from "./runner";
export type {
  PipelineMode,
  PipelineOptions,
  PipelineResult,
  PhaseResult,
  PipelineState,
  DealFingerprint,
} from "./types";
export { getMcpServers, ALLOWED_TOOLS, DEFAULT_OPTIONS } from "./config";
export {
  getResearchPrompt,
  getWritePrompt,
  getPublishPrompt,
  getFullPipelinePrompt,
} from "./prompts";
