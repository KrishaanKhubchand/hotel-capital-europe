"use client"

import { Minus, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { TIME_ESTIMATE_PRESETS, formatEstimate, getNextEstimate } from "@/lib/admin/types"

interface TimeEstimatePickerProps {
  value: number
  onChange: (value: number) => void
  compact?: boolean
  className?: string
}

export function TimeEstimatePicker({
  value,
  onChange,
  compact = false,
  className,
}: TimeEstimatePickerProps) {
  const handleDecrement = () => {
    onChange(getNextEstimate(value, "down"))
  }

  const handleIncrement = () => {
    onChange(getNextEstimate(value, "up"))
  }

  if (compact) {
    return (
      <div className={cn("inline-flex items-center gap-1", className)}>
        <button
          onClick={handleDecrement}
          className="p-0.5 hover:bg-zinc-100 rounded transition-colors"
        >
          <Minus className="w-3 h-3 text-zinc-400" />
        </button>
        <span className="text-xs font-medium text-zinc-600 min-w-[32px] text-center">
          {formatEstimate(value)}
        </span>
        <button
          onClick={handleIncrement}
          className="p-0.5 hover:bg-zinc-100 rounded transition-colors"
        >
          <Plus className="w-3 h-3 text-zinc-400" />
        </button>
      </div>
    )
  }

  return (
    <div className={cn("space-y-3", className)}>
      {/* +/- Controls */}
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={handleDecrement}
        >
          <Minus className="w-4 h-4" />
        </Button>
        <div className="min-w-[80px] text-center">
          <span className="text-lg font-semibold text-zinc-900">
            {formatEstimate(value)}
          </span>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={handleIncrement}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Preset buttons */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {TIME_ESTIMATE_PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className={cn(
              "px-2.5 py-1 text-xs rounded-md transition-colors",
              value === preset
                ? "bg-zinc-900 text-white"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            )}
          >
            {formatEstimate(preset)}
          </button>
        ))}
      </div>
    </div>
  )
}

// Compact inline badge with estimate
export function TimeEstimateBadge({ 
  minutes, 
  className 
}: { 
  minutes: number
  className?: string 
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700",
        className
      )}
    >
      ⏱️ {formatEstimate(minutes)}
    </span>
  )
}
