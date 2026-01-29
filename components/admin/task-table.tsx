"use client"

import { useState, useMemo } from "react"
import { 
  ChevronDown, 
  ChevronRight, 
  MoreHorizontal, 
  CheckCircle2, 
  Circle,
  User,
  Clock
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { TaskTimer } from "./task-timer"
import { TimeEstimatePicker, TimeEstimateBadge } from "./time-estimate-picker"
import type { Task, DueDateGroup } from "@/lib/admin/types"
import { 
  getDueDateGroup, 
  DUE_DATE_GROUP_CONFIG, 
  formatDueDate,
  formatDuration 
} from "@/lib/admin/types"

export type TaskGroupBy = "status" | "dueDate" | "owner" | "none"
export type TaskSortBy = "dueDate" | "created" | "estimate" | "status"
export type SortOrder = "asc" | "desc"

interface TaskTableProps {
  tasks: Task[]
  groupBy: TaskGroupBy
  sortBy: TaskSortBy
  sortOrder: SortOrder
  onTaskClick?: (task: Task) => void
  onStatusChange?: (taskId: string, status: Task["status"]) => void
  onEstimateChange?: (taskId: string, minutes: number) => void
  onEdit?: (task: Task) => void
  onDelete?: (task: Task) => void
}

const STATUS_CONFIG = {
  todo: { label: "To Do", color: "text-zinc-600", order: 0 },
  in_progress: { label: "In Progress", color: "text-blue-600", order: 1 },
  done: { label: "Done", color: "text-emerald-600", order: 2 },
}

function getGroupKey(task: Task, groupBy: TaskGroupBy): string {
  switch (groupBy) {
    case "status":
      return task.status
    case "dueDate":
      return getDueDateGroup(task.dueDate)
    case "owner":
      return task.ownerName || "Unassigned"
    case "none":
      return "all"
  }
}

function getGroupConfig(groupBy: TaskGroupBy, key: string): { label: string; color: string; order: number } {
  switch (groupBy) {
    case "status":
      return STATUS_CONFIG[key as Task["status"]] || { label: key, color: "text-zinc-600", order: 99 }
    case "dueDate":
      return DUE_DATE_GROUP_CONFIG[key as DueDateGroup] || { label: key, color: "text-zinc-600", order: 99 }
    case "owner":
      return { label: key, color: "text-zinc-700", order: key === "Unassigned" ? 99 : 0 }
    case "none":
      return { label: "All Tasks", color: "text-zinc-700", order: 0 }
  }
}

function sortTasks(tasks: Task[], sortBy: TaskSortBy, sortOrder: SortOrder): Task[] {
  return [...tasks].sort((a, b) => {
    let comparison = 0
    
    switch (sortBy) {
      case "dueDate":
        // Tasks without due date go to end
        if (!a.dueDate && !b.dueDate) comparison = 0
        else if (!a.dueDate) comparison = 1
        else if (!b.dueDate) comparison = -1
        else comparison = a.dueDate - b.dueDate
        break
      case "created":
        comparison = b.createdAt - a.createdAt // Newest first by default
        break
      case "estimate":
        comparison = a.estimatedMinutes - b.estimatedMinutes
        break
      case "status":
        comparison = STATUS_CONFIG[a.status].order - STATUS_CONFIG[b.status].order
        break
    }
    
    return sortOrder === "desc" ? -comparison : comparison
  })
}

function DueDateCell({ dueDate }: { dueDate?: number }) {
  if (!dueDate) return <span className="text-zinc-300">—</span>
  
  const group = getDueDateGroup(dueDate)
  const config = DUE_DATE_GROUP_CONFIG[group]
  
  return (
    <span className={cn("text-sm", config.color)}>
      {formatDueDate(dueDate)}
    </span>
  )
}

function OwnerCell({ ownerName }: { ownerName?: string }) {
  if (!ownerName) return <span className="text-zinc-300">—</span>
  
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-5 h-5 rounded-full bg-zinc-200 flex items-center justify-center flex-shrink-0">
        <span className="text-[10px] font-medium text-zinc-600">
          {ownerName.charAt(0).toUpperCase()}
        </span>
      </div>
      <span className="text-sm text-zinc-600 truncate">{ownerName}</span>
    </div>
  )
}

function TaskRow({
  task,
  onTaskClick,
  onStatusChange,
  onEstimateChange,
  onEdit,
  onDelete,
}: {
  task: Task
  onTaskClick?: (task: Task) => void
  onStatusChange?: (taskId: string, status: Task["status"]) => void
  onEstimateChange?: (taskId: string, minutes: number) => void
  onEdit?: (task: Task) => void
  onDelete?: (task: Task) => void
}) {
  const handleStatusToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    onStatusChange?.(task.id, task.status === "done" ? "todo" : "done")
  }

  return (
    <tr
      className={cn(
        "border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors group cursor-pointer",
        task.status === "done" && "bg-zinc-50/30"
      )}
      onClick={() => onTaskClick?.(task)}
    >
      {/* Checkbox */}
      <td className="w-10 px-3 py-3">
        <button onClick={handleStatusToggle} className="flex items-center justify-center">
          {task.status === "done" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          ) : (
            <Circle className="w-5 h-5 text-zinc-300 hover:text-zinc-400 transition-colors" />
          )}
        </button>
      </td>

      {/* Title */}
      <td className="px-3 py-3">
        <span
          className={cn(
            "text-sm font-medium",
            task.status === "done" ? "line-through text-zinc-400" : "text-zinc-900"
          )}
        >
          {task.title}
        </span>
      </td>

      {/* Contact */}
      <td className="w-[140px] px-3 py-3">
        {task.contactName ? (
          <span className="text-sm text-zinc-600 truncate block">{task.contactName}</span>
        ) : (
          <span className="text-zinc-300">—</span>
        )}
      </td>

      {/* Owner */}
      <td className="w-[120px] px-3 py-3">
        <OwnerCell ownerName={task.ownerName} />
      </td>

      {/* Due Date */}
      <td className="w-[100px] px-3 py-3">
        <DueDateCell dueDate={task.dueDate} />
      </td>

      {/* Estimate */}
      <td className="w-[100px] px-3 py-3" onClick={(e) => e.stopPropagation()}>
        <TimeEstimatePicker
          value={task.estimatedMinutes}
          onChange={(value) => onEstimateChange?.(task.id, value)}
          compact
        />
      </td>

      {/* Timer */}
      <td className="w-[100px] px-3 py-3" onClick={(e) => e.stopPropagation()}>
        {task.status !== "done" ? (
          <TaskTimer
            taskId={task.id}
            estimatedMinutes={task.estimatedMinutes}
            totalTimeSpentMs={task.totalTimeSpentMs}
            compact
          />
        ) : (
          <span className="text-xs text-zinc-400">
            {formatDuration(task.totalTimeSpentMs)}
          </span>
        )}
      </td>

      {/* Actions */}
      <td className="w-10 px-2 py-3">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="p-1.5 hover:bg-zinc-200 rounded transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="w-4 h-4 text-zinc-400" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit?.(task)}>Edit</DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete?.(task)}
                className="text-red-600"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}

export function TaskTable({
  tasks,
  groupBy,
  sortBy,
  sortOrder,
  onTaskClick,
  onStatusChange,
  onEstimateChange,
  onEdit,
  onDelete,
}: TaskTableProps) {
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set(["done"]))

  // Group and sort tasks
  const groupedTasks = useMemo(() => {
    const groups = new Map<string, Task[]>()

    // Group tasks
    tasks.forEach((task) => {
      const key = getGroupKey(task, groupBy)
      if (!groups.has(key)) {
        groups.set(key, [])
      }
      groups.get(key)!.push(task)
    })

    // Sort tasks within each group
    groups.forEach((groupTasks, key) => {
      groups.set(key, sortTasks(groupTasks, sortBy, sortOrder))
    })

    // Sort groups by their order
    const sortedGroups = Array.from(groups.entries()).sort((a, b) => {
      const configA = getGroupConfig(groupBy, a[0])
      const configB = getGroupConfig(groupBy, b[0])
      return configA.order - configB.order
    })

    return sortedGroups
  }, [tasks, groupBy, sortBy, sortOrder])

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  if (groupBy === "none") {
    const sortedTasks = sortTasks(tasks, sortBy, sortOrder)
    
    return (
      <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50">
              <th className="w-10 px-3 py-2"></th>
              <th className="px-3 py-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Title</th>
              <th className="w-[140px] px-3 py-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Contact</th>
              <th className="w-[120px] px-3 py-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Owner</th>
              <th className="w-[100px] px-3 py-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Due</th>
              <th className="w-[100px] px-3 py-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Estimate</th>
              <th className="w-[100px] px-3 py-2 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Timer</th>
              <th className="w-10 px-2 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {sortedTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onTaskClick={onTaskClick}
                onStatusChange={onStatusChange}
                onEstimateChange={onEstimateChange}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {groupedTasks.map(([groupKey, groupTasks]) => {
        const config = getGroupConfig(groupBy, groupKey)
        const isCollapsed = collapsedGroups.has(groupKey)

        return (
          <div key={groupKey} className="bg-white rounded-lg border border-zinc-200 overflow-hidden">
            {/* Group Header */}
            <button
              onClick={() => toggleGroup(groupKey)}
              className="w-full flex items-center gap-2 px-4 py-2.5 bg-zinc-50 hover:bg-zinc-100 border-b border-zinc-200 transition-colors text-left"
            >
              <span className="text-zinc-400">
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </span>
              <span className={cn("text-sm font-semibold", config.color)}>
                {config.label}
              </span>
              <span className="text-xs text-zinc-400 bg-zinc-200 px-1.5 py-0.5 rounded">
                {groupTasks.length}
              </span>
            </button>

            {/* Table */}
            {!isCollapsed && (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-100 bg-white">
                    <th className="w-10 px-3 py-2"></th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-zinc-400 uppercase tracking-wide">Title</th>
                    <th className="w-[140px] px-3 py-2 text-left text-xs font-medium text-zinc-400 uppercase tracking-wide">Contact</th>
                    <th className="w-[120px] px-3 py-2 text-left text-xs font-medium text-zinc-400 uppercase tracking-wide">Owner</th>
                    <th className="w-[100px] px-3 py-2 text-left text-xs font-medium text-zinc-400 uppercase tracking-wide">Due</th>
                    <th className="w-[100px] px-3 py-2 text-left text-xs font-medium text-zinc-400 uppercase tracking-wide">Est.</th>
                    <th className="w-[100px] px-3 py-2 text-left text-xs font-medium text-zinc-400 uppercase tracking-wide">Timer</th>
                    <th className="w-10 px-2 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {groupTasks.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      onTaskClick={onTaskClick}
                      onStatusChange={onStatusChange}
                      onEstimateChange={onEstimateChange}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )
      })}

      {groupedTasks.length === 0 && (
        <div className="bg-white rounded-lg border border-zinc-200 p-12 text-center">
          <p className="text-zinc-400">No tasks to display</p>
        </div>
      )}
    </div>
  )
}
