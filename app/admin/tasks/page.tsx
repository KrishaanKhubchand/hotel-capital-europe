"use client"

import { useState, useMemo } from "react"
import { Plus, Search, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TaskTable, type TaskGroupBy, type TaskSortBy, type SortOrder } from "@/components/admin/task-table"
import { TaskDetailModal } from "@/components/admin/task-detail-modal"
import { mockTasks, mockTaskComments } from "@/lib/admin/mock-data"
import type { Task, TaskComment } from "@/lib/admin/types"

const GROUP_OPTIONS: { value: TaskGroupBy; label: string }[] = [
  { value: "status", label: "Status" },
  { value: "dueDate", label: "Due Date" },
  { value: "owner", label: "Owner" },
  { value: "none", label: "None" },
]

const SORT_OPTIONS: { value: TaskSortBy; label: string }[] = [
  { value: "dueDate", label: "Due Date" },
  { value: "created", label: "Created" },
  { value: "estimate", label: "Estimate" },
  { value: "status", label: "Status" },
]

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [comments, setComments] = useState<TaskComment[]>(mockTaskComments)
  const [search, setSearch] = useState("")
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  
  // Grouping and sorting state
  const [groupBy, setGroupBy] = useState<TaskGroupBy>("dueDate")
  const [sortBy, setSortBy] = useState<TaskSortBy>("dueDate")
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc")

  // Filter tasks by search
  const filteredTasks = useMemo(() => {
    if (!search) return tasks
    const searchLower = search.toLowerCase()
    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(searchLower) ||
        task.description?.toLowerCase().includes(searchLower) ||
        task.contactName?.toLowerCase().includes(searchLower) ||
        task.ownerName?.toLowerCase().includes(searchLower)
    )
  }, [tasks, search])

  // Count active tasks
  const activeCount = tasks.filter((t) => t.status !== "done").length

  const handleTaskUpdate = (updates: Partial<Task>) => {
    if (!selectedTask) return

    setTasks((prev) =>
      prev.map((t) =>
        t.id === selectedTask.id ? { ...t, ...updates } : t
      )
    )
    setSelectedTask((prev) => (prev ? { ...prev, ...updates } : null))
  }

  const handleStatusChange = (taskId: string, status: Task["status"]) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status,
              completedAt: status === "done" ? Date.now() : undefined,
            }
          : t
      )
    )
  }

  const handleEstimateChange = (taskId: string, minutes: number) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, estimatedMinutes: minutes } : t
      )
    )
  }

  const handleAddComment = (content: string) => {
    if (!selectedTask) return

    const newComment: TaskComment = {
      id: `comment-${Date.now()}`,
      taskId: selectedTask.id,
      content,
      authorName: "Krish",
      createdAt: Date.now(),
    }
    setComments((prev) => [...prev, newComment])
  }

  const handleDeleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId))
  }

  const handleEditComment = (commentId: string, content: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId ? { ...c, content, updatedAt: Date.now() } : c
      )
    )
  }

  const handleDeleteTask = () => {
    if (!selectedTask) return
    setTasks((prev) => prev.filter((t) => t.id !== selectedTask.id))
    setSelectedTask(null)
  }

  const selectedTaskComments = selectedTask
    ? comments
        .filter((c) => c.taskId === selectedTask.id)
        .sort((a, b) => a.createdAt - b.createdAt)
    : []

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Tasks</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {activeCount} active task{activeCount !== 1 ? "s" : ""}
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Task
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Group By */}
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-zinc-500">Group:</span>
            <Select value={groupBy} onValueChange={(v) => setGroupBy(v as TaskGroupBy)}>
              <SelectTrigger className="w-[110px] h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GROUP_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-zinc-500">Sort:</span>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as TaskSortBy)}>
              <SelectTrigger className="w-[110px] h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 p-0"
              onClick={toggleSortOrder}
              title={sortOrder === "asc" ? "Ascending" : "Descending"}
            >
              {sortOrder === "asc" ? (
                <ArrowUp className="w-4 h-4" />
              ) : (
                <ArrowDown className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Task Table */}
      <TaskTable
        tasks={filteredTasks}
        groupBy={groupBy}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onTaskClick={setSelectedTask}
        onStatusChange={handleStatusChange}
        onEstimateChange={handleEstimateChange}
        onEdit={setSelectedTask}
        onDelete={(task) => {
          setTasks((prev) => prev.filter((t) => t.id !== task.id))
        }}
      />

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedTask}
        comments={selectedTaskComments}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdate={handleTaskUpdate}
        onDelete={handleDeleteTask}
        onAddComment={handleAddComment}
        onEditComment={handleEditComment}
        onDeleteComment={handleDeleteComment}
      />
    </div>
  )
}
