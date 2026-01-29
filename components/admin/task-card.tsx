"use client"

import { User, Calendar, MessageSquare, CheckCircle2, Circle } from "lucide-react"
import { cn } from "@/lib/utils"
import { TaskTimer } from "./task-timer"
import { TimeEstimateBadge } from "./time-estimate-picker"
import type { Task } from "@/lib/admin/types"
import { formatDuration } from "@/lib/admin/types"

interface TaskCardProps {
  task: Task
  commentCount?: number
  onClick?: () => void
  onStatusChange?: (status: Task["status"]) => void
  onTimerStart?: () => void
  onTimerStop?: (elapsedMs: number) => void
  className?: string
}

function formatDueDate(timestamp?: number): string | null {
  if (!timestamp) return null
  
  const now = Date.now()
  const diff = timestamp - now
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days < 0) return "Overdue"
  if (days === 0) return "Today"
  if (days === 1) return "Tomorrow"
  if (days < 7) return `${days} days`
  
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export function TaskCard({
  task,
  commentCount = 0,
  onClick,
  onStatusChange,
  onTimerStart,
  onTimerStop,
  className,
}: TaskCardProps) {
  const dueLabel = formatDueDate(task.dueDate)
  const isOverdue = task.dueDate && task.dueDate < Date.now() && task.status !== "done"

  const handleStatusToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (task.status === "done") {
      onStatusChange?.("todo")
    } else {
      onStatusChange?.("done")
    }
  }

  return (
    <div
      className={cn(
        "group bg-white border border-zinc-200 rounded-lg p-4 hover:border-zinc-300 hover:shadow-sm transition-all cursor-pointer",
        task.status === "done" && "bg-zinc-50 opacity-75",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        {/* Status checkbox */}
        <button
          onClick={handleStatusToggle}
          className="mt-0.5 flex-shrink-0"
        >
          {task.status === "done" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          ) : (
            <Circle className="w-5 h-5 text-zinc-300 hover:text-zinc-400 transition-colors" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3
            className={cn(
              "text-sm font-medium text-zinc-900 mb-1",
              task.status === "done" && "line-through text-zinc-500"
            )}
          >
            {task.title}
          </h3>

          {/* Meta row */}
          <div className="flex items-center flex-wrap gap-2 text-xs">
            {/* Linked contact */}
            {task.contactName && (
              <span className="inline-flex items-center gap-1 text-zinc-500">
                <User className="w-3 h-3" />
                {task.contactName}
              </span>
            )}

            {/* Due date */}
            {dueLabel && (
              <span
                className={cn(
                  "inline-flex items-center gap-1",
                  isOverdue ? "text-red-600" : "text-zinc-500"
                )}
              >
                <Calendar className="w-3 h-3" />
                {dueLabel}
              </span>
            )}

            {/* Comment count */}
            {commentCount > 0 && (
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <MessageSquare className="w-3 h-3" />
                {commentCount}
              </span>
            )}

            {/* Time spent indicator */}
            {task.totalTimeSpentMs > 0 && task.status !== "done" && (
              <span className="text-zinc-400">
                {formatDuration(task.totalTimeSpentMs)} spent
              </span>
            )}
          </div>
        </div>

        {/* Right side: Timer and Estimate */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <TimeEstimateBadge minutes={task.estimatedMinutes} />
          
          {task.status !== "done" && (
            <div onClick={(e) => e.stopPropagation()}>
              <TaskTimer
                taskId={task.id}
                estimatedMinutes={task.estimatedMinutes}
                totalTimeSpentMs={task.totalTimeSpentMs}
                onStart={onTimerStart}
                onStop={(_, elapsed) => onTimerStop?.(elapsed)}
                compact
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Compact inline version for lists
export function TaskCardCompact({
  task,
  onClick,
}: {
  task: Task
  onClick?: () => void
}) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 hover:bg-zinc-50 rounded cursor-pointer group"
      onClick={onClick}
    >
      {task.status === "done" ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
      ) : (
        <Circle className="w-4 h-4 text-zinc-300 flex-shrink-0" />
      )}
      
      <span
        className={cn(
          "text-sm flex-1 truncate",
          task.status === "done" && "line-through text-zinc-400"
        )}
      >
        {task.title}
      </span>
      
      <TimeEstimateBadge minutes={task.estimatedMinutes} className="text-[10px]" />
    </div>
  )
}
