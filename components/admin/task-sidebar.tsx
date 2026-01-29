"use client"

import { useState } from "react"
import { Plus, X, CheckSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TaskCardCompact } from "./task-card"
import { TimeEstimatePicker } from "./time-estimate-picker"
import type { Task } from "@/lib/admin/types"

interface TaskSidebarProps {
  tasks: Task[]
  contactId?: string
  contactName?: string
  onAddTask?: (task: Omit<Task, "id" | "createdAt">) => void
  onTaskClick?: (task: Task) => void
  className?: string
}

export function TaskSidebar({
  tasks,
  contactId,
  contactName,
  onAddTask,
  onTaskClick,
  className,
}: TaskSidebarProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newEstimate, setNewEstimate] = useState(5)

  const activeTasks = tasks.filter((t) => t.status !== "done")
  const completedTasks = tasks.filter((t) => t.status === "done")

  const handleAddTask = () => {
    if (!newTitle.trim()) return

    onAddTask?.({
      title: newTitle.trim(),
      contactId,
      contactName,
      status: "todo",
      estimatedMinutes: newEstimate,
      totalTimeSpentMs: 0,
    })

    setNewTitle("")
    setNewEstimate(5)
    setIsAdding(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAddTask()
    }
    if (e.key === "Escape") {
      setIsAdding(false)
      setNewTitle("")
    }
  }

  return (
    <div className={cn("bg-white border border-zinc-200 rounded-lg", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-zinc-500" />
          <span className="text-sm font-medium text-zinc-900">
            Tasks
          </span>
          {activeTasks.length > 0 && (
            <span className="text-xs text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded">
              {activeTasks.length}
            </span>
          )}
        </div>
        {onAddTask && !isAdding && (
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => setIsAdding(true)}
          >
            <Plus className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Add Task Form */}
      {isAdding && (
        <div className="p-3 border-b border-zinc-100 space-y-3">
          <div className="flex items-center gap-2">
            <Input
              placeholder="Task title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              className="text-sm h-8"
              autoFocus
            />
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => {
                setIsAdding(false)
                setNewTitle("")
              }}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <TimeEstimatePicker
              value={newEstimate}
              onChange={setNewEstimate}
              compact
            />
            <Button size="sm" onClick={handleAddTask} disabled={!newTitle.trim()}>
              Add
            </Button>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="max-h-[300px] overflow-y-auto">
        {activeTasks.length > 0 ? (
          <div className="py-1">
            {activeTasks.map((task) => (
              <TaskCardCompact
                key={task.id}
                task={task}
                onClick={() => onTaskClick?.(task)}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-zinc-400 text-center py-6">
            No active tasks
          </p>
        )}

        {/* Completed section */}
        {completedTasks.length > 0 && (
          <div className="border-t border-zinc-100">
            <div className="px-3 py-2">
              <span className="text-xs text-zinc-400">
                Completed ({completedTasks.length})
              </span>
            </div>
            {completedTasks.slice(0, 3).map((task) => (
              <TaskCardCompact
                key={task.id}
                task={task}
                onClick={() => onTaskClick?.(task)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Floating button to quickly add a task
export function QuickAddTaskButton({
  contactId,
  contactName,
  onAdd,
}: {
  contactId?: string
  contactName?: string
  onAdd?: (task: Omit<Task, "id" | "createdAt">) => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [estimate, setEstimate] = useState(5)

  const handleAdd = () => {
    if (!title.trim()) return

    onAdd?.({
      title: title.trim(),
      contactId,
      contactName,
      status: "todo",
      estimatedMinutes: estimate,
      totalTimeSpentMs: 0,
    })

    setTitle("")
    setEstimate(5)
    setIsOpen(false)
  }

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        size="sm"
        className="gap-1.5"
        onClick={() => setIsOpen(true)}
      >
        <Plus className="w-3.5 h-3.5" />
        Add Task
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2 p-2 bg-white border border-zinc-200 rounded-lg shadow-sm">
      <Input
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAdd()
          if (e.key === "Escape") setIsOpen(false)
        }}
        className="text-sm h-8 w-48"
        autoFocus
      />
      <TimeEstimatePicker value={estimate} onChange={setEstimate} compact />
      <Button size="sm" onClick={handleAdd} disabled={!title.trim()}>
        Add
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={() => setIsOpen(false)}
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  )
}
