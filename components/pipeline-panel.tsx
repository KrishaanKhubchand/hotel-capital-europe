"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Play, FileSearch, FileText, Upload, CheckCircle2, XCircle } from "lucide-react";

type PipelineMode = "deals" | "news" | "mixed";
type SkillType = "research" | "write" | "publish" | "full";

interface PipelineResult {
  success: boolean;
  phase?: string;
  articlesPublished?: number;
  articlesDrafted?: number;
  errors?: string[];
  totalCostUsd?: number;
  durationMs?: number;
  output?: string;
  costUsd?: number;
}

interface PipelineStatus {
  status: string;
  configured: {
    anthropic: boolean;
    firecrawl: boolean;
    braveSearch: boolean;
    pipelineSecret: boolean;
  };
}

export function PipelinePanel() {
  const [mode, setMode] = useState<PipelineMode>("mixed");
  const [isRunning, setIsRunning] = useState(false);
  const [activeSkill, setActiveSkill] = useState<SkillType | null>(null);
  const [result, setResult] = useState<PipelineResult | null>(null);
  const [status, setStatus] = useState<PipelineStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkStatus = async () => {
    try {
      const response = await fetch("/api/pipeline");
      const data = await response.json();
      setStatus(data);
      setError(null);
    } catch (err) {
      setError("Failed to check pipeline status");
    }
  };

  const runPipeline = async (skill: SkillType) => {
    setIsRunning(true);
    setActiveSkill(skill);
    setResult(null);
    setError(null);

    try {
      const response = await fetch("/api/pipeline", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_PIPELINE_SECRET || ""}`,
        },
        body: JSON.stringify({
          mode,
          skill,
          dryRun: false,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Pipeline request failed");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setIsRunning(false);
      setActiveSkill(null);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="size-5" />
          Content Pipeline
        </CardTitle>
        <CardDescription>
          Run the Tanzania Business Journal content automation pipeline
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mode selector */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Research Mode</label>
          <Select value={mode} onValueChange={(v) => setMode(v as PipelineMode)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mixed">Mixed (Deals + News)</SelectItem>
              <SelectItem value="deals">Deals Only</SelectItem>
              <SelectItem value="news">News Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Action buttons */}
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              onClick={() => runPipeline("research")}
              disabled={isRunning}
              className="flex-col h-auto py-3"
            >
              {activeSkill === "research" ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <FileSearch className="size-5" />
              )}
              <span className="text-xs mt-1">Research</span>
            </Button>

            <Button
              variant="outline"
              onClick={() => runPipeline("write")}
              disabled={isRunning}
              className="flex-col h-auto py-3"
            >
              {activeSkill === "write" ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <FileText className="size-5" />
              )}
              <span className="text-xs mt-1">Write</span>
            </Button>

            <Button
              variant="outline"
              onClick={() => runPipeline("publish")}
              disabled={isRunning}
              className="flex-col h-auto py-3"
            >
              {activeSkill === "publish" ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <Upload className="size-5" />
              )}
              <span className="text-xs mt-1">Publish</span>
            </Button>
          </div>

          <Button
            onClick={() => runPipeline("full")}
            disabled={isRunning}
            className="w-full"
          >
            {activeSkill === "full" ? (
              <>
                <Loader2 className="size-4 animate-spin mr-2" />
                Running Full Pipeline...
              </>
            ) : (
              <>
                <Play className="size-4 mr-2" />
                Run Full Pipeline
              </>
            )}
          </Button>

          <Button
            variant="ghost"
            onClick={checkStatus}
            disabled={isRunning}
            className="w-full"
            size="sm"
          >
            Check Configuration Status
          </Button>
        </div>

        {/* Status display */}
        {status && (
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <div className="text-sm font-medium">Configuration Status</div>
            <div className="flex flex-wrap gap-2">
              <Badge variant={status.configured.anthropic ? "default" : "destructive"}>
                Anthropic {status.configured.anthropic ? "✓" : "✗"}
              </Badge>
              <Badge variant={status.configured.firecrawl ? "default" : "secondary"}>
                Firecrawl {status.configured.firecrawl ? "✓" : "○"}
              </Badge>
              <Badge variant={status.configured.braveSearch ? "default" : "secondary"}>
                Brave {status.configured.braveSearch ? "✓" : "○"}
              </Badge>
              <Badge variant={status.configured.pipelineSecret ? "default" : "destructive"}>
                Auth {status.configured.pipelineSecret ? "✓" : "✗"}
              </Badge>
            </div>
          </div>
        )}

        {/* Result display */}
        {result && (
          <div
            className={`p-4 rounded-lg space-y-2 ${
              result.success ? "bg-green-50 dark:bg-green-950" : "bg-red-50 dark:bg-red-950"
            }`}
          >
            <div className="flex items-center gap-2">
              {result.success ? (
                <CheckCircle2 className="size-5 text-green-600" />
              ) : (
                <XCircle className="size-5 text-red-600" />
              )}
              <span className="font-medium">
                {result.success ? "Pipeline Completed" : "Pipeline Failed"}
              </span>
            </div>
            <div className="text-sm space-y-1">
              {result.phase && <div>Phase: {result.phase}</div>}
              {result.articlesDrafted !== undefined && (
                <div>Articles Drafted: {result.articlesDrafted}</div>
              )}
              {result.articlesPublished !== undefined && (
                <div>Articles Published: {result.articlesPublished}</div>
              )}
              {result.totalCostUsd !== undefined && (
                <div>Cost: ${result.totalCostUsd.toFixed(4)}</div>
              )}
              {result.costUsd !== undefined && (
                <div>Cost: ${result.costUsd.toFixed(4)}</div>
              )}
              {result.durationMs !== undefined && (
                <div>Duration: {(result.durationMs / 1000).toFixed(1)}s</div>
              )}
              {result.errors && result.errors.length > 0 && (
                <div className="text-red-600">
                  Errors: {result.errors.join(", ")}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Error display */}
        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg">
            <div className="flex items-center gap-2 text-red-600">
              <XCircle className="size-5" />
              <span className="font-medium">Error</span>
            </div>
            <div className="text-sm text-red-600 mt-1">{error}</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
