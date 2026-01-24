/**
 * Pipeline types for Claude Agent SDK automation
 */

export type PipelineMode = "deals" | "newsletter" | "mixed";

export type PipelinePhase = "research" | "write" | "publish" | "complete";

export interface PipelineOptions {
  /** Which pipeline to run */
  mode: PipelineMode;
  /** Skip the research phase (use existing research) */
  skipResearch?: boolean;
  /** Skip the publish phase (keep as drafts) */
  skipPublish?: boolean;
  /** Dry run - don't actually write files */
  dryRun?: boolean;
  /** Maximum budget in USD */
  maxBudgetUsd?: number;
  /** Maximum turns per phase */
  maxTurnsPerPhase?: number;
}

export interface PipelineResult {
  /** Whether the pipeline completed successfully */
  success: boolean;
  /** Final phase reached */
  phase: PipelinePhase;
  /** Number of articles published (if applicable) */
  articlesPublished: number;
  /** Number of articles drafted (if applicable) */
  articlesDrafted: number;
  /** Any errors encountered */
  errors: string[];
  /** Total cost in USD */
  totalCostUsd: number;
  /** Duration in milliseconds */
  durationMs: number;
  /** Session ID for debugging */
  sessionId?: string;
}

export interface PhaseResult {
  /** Phase name */
  phase: PipelinePhase;
  /** Whether this phase succeeded */
  success: boolean;
  /** Phase output/result text */
  output: string;
  /** Errors in this phase */
  errors: string[];
  /** Cost for this phase in USD */
  costUsd: number;
  /** Duration in milliseconds */
  durationMs: number;
}

export interface PipelineState {
  lastResearchRun: string | null;
  lastWriteRun: string | null;
  lastPublishRun: string | null;
  publishedSlugs: string[];
  pendingDrafts: string[];
  fingerprints: Record<string, DealFingerprint>;
}

export interface DealFingerprint {
  company: string;
  amount: number;
  type: string;
  date?: string;
}
