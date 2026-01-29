"use client"

import { useState, useEffect, useCallback } from "react"
import { Play, Pause, Square } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatDuration } from "@/lib/admin/types"

interface TaskTimerProps {
  taskId: string
  estimatedMinutes: number
  totalTimeSpentMs: number
  onStart?: (taskId: string) => void
  onPause?: (taskId: string, elapsedMs: number) => void
  onStop?: (taskId: string, elapsedMs: number) => void
  compact?: boolean
  className?: string
}

// Global state to track which task's timer is running
let activeTimerTaskId: string | null = null
let activeTimerStartTime: number | null = null

export function TaskTimer({
  taskId,
  estimatedMinutes,
  totalTimeSpentMs,
  onStart,
  onPause,
  onStop,
  compact = false,
  className,
}: TaskTimerProps) {
  const [isRunning, setIsRunning] = useState(activeTimerTaskId === taskId)
  const [sessionElapsedMs, setSessionElapsedMs] = useState(0)

  // Update elapsed time when timer is running
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      if (activeTimerStartTime) {
        setSessionElapsedMs(Date.now() - activeTimerStartTime)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [isRunning])

  // Sync with global state when component mounts
  useEffect(() => {
    if (activeTimerTaskId === taskId && activeTimerStartTime) {
      setIsRunning(true)
      setSessionElapsedMs(Date.now() - activeTimerStartTime)
    }
  }, [taskId])

  const handleStart = useCallback(() => {
    // Stop any other running timer first
    if (activeTimerTaskId && activeTimerTaskId !== taskId) {
      // In a real app, this would persist the other timer's elapsed time
    }

    activeTimerTaskId = taskId
    activeTimerStartTime = Date.now()
    setIsRunning(true)
    setSessionElapsedMs(0)
    onStart?.(taskId)
  }, [taskId, onStart])

  const handlePause = useCallback(() => {
    if (activeTimerTaskId === taskId) {
      const elapsed = activeTimerStartTime ? Date.now() - activeTimerStartTime : 0
      activeTimerTaskId = null
      activeTimerStartTime = null
      setIsRunning(false)
      onPause?.(taskId, elapsed)
    }
  }, [taskId, onPause])

  const handleStop = useCallback(() => {
    if (activeTimerTaskId === taskId) {
      const elapsed = activeTimerStartTime ? Date.now() - activeTimerStartTime : 0
      activeTimerTaskId = null
      activeTimerStartTime = null
      setIsRunning(false)
      setSessionElapsedMs(0)
      onStop?.(taskId, elapsed)
    }
  }, [taskId, onStop])

  const totalElapsed = totalTimeSpentMs + (isRunning ? sessionElapsedMs : 0)
  const estimatedMs = estimatedMinutes * 60 * 1000
  const progress = Math.min((totalElapsed / estimatedMs) * 100, 100)
  const isOvertime = totalElapsed > estimatedMs

  if (compact) {
    return (
      <div className={cn("inline-flex items-center gap-1.5", className)}>
        {!isRunning ? (
          <button
            onClick={handleStart}
            className="p-1 hover:bg-emerald-100 rounded transition-colors"
            title="Start timer"
          >
            <Play className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
          </button>
        ) : (
          <>
            <button
              onClick={handlePause}
              className="p-1 hover:bg-amber-100 rounded transition-colors"
              title="Pause timer"
            >
              <Pause className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
            </button>
            <button
              onClick={handleStop}
              className="p-1 hover:bg-red-100 rounded transition-colors"
              title="Stop timer"
            >
              <Square className="w-3.5 h-3.5 text-red-600 fill-red-600" />
            </button>
          </>
        )}
        <span
          className={cn(
            "text-xs font-mono",
            isRunning && "text-emerald-600 font-medium",
            isOvertime && "text-red-600"
          )}
        >
          {formatDuration(totalElapsed)}
        </span>
      </div>
    )
  }

  return (
    <div className={cn("space-y-2", className)}>
      {/* Timer display */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="p-2 bg-emerald-100 hover:bg-emerald-200 rounded-full transition-colors"
              title="Start timer"
            >
              <Play className="w-5 h-5 text-emerald-700 fill-emerald-700" />
            </button>
          ) : (
            <div className="flex items-center gap-1">
              <button
                onClick={handlePause}
                className="p-2 bg-amber-100 hover:bg-amber-200 rounded-full transition-colors"
                title="Pause timer"
              >
                <Pause className="w-5 h-5 text-amber-700 fill-amber-700" />
              </button>
              <button
                onClick={handleStop}
                className="p-2 bg-red-100 hover:bg-red-200 rounded-full transition-colors"
                title="Stop timer"
              >
                <Square className="w-5 h-5 text-red-700 fill-red-700" />
              </button>
            </div>
          )}
          <div>
            <div
              className={cn(
                "text-2xl font-mono font-semibold",
                isRunning && "text-emerald-600",
                isOvertime && "text-red-600"
              )}
            >
              {formatDuration(totalElapsed)}
            </div>
            <div className="text-xs text-zinc-500">
              of {formatDuration(estimatedMs)} estimated
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-300",
            isOvertime ? "bg-red-500" : isRunning ? "bg-emerald-500" : "bg-blue-500"
          )}
          style={{ width: `${progress}%` }}
        />
      </div>

      {isRunning && (
        <p className="text-xs text-emerald-600 animate-pulse">
          Timer running...
        </p>
      )}
    </div>
  )
}
