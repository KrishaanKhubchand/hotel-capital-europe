"use client"

import { useState, useEffect } from "react"
import { 
  Clock, 
  CheckCircle2, 
  Circle,
  Link2,
  User,
  CalendarDays
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { DatePickerPanel } from "./date-picker-panel"
import { 
  Dialog, 
  DialogContent, 
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TaskTimer } from "./task-timer"
import { TimeEstimatePicker } from "./time-estimate-picker"
import { CommentThread } from "./comment-thread"
import type { Task, TaskComment } from "@/lib/admin/types"
import { TEAM_MEMBERS, formatDueDate, getDueDateGroup, formatDuration } from "@/lib/admin/types"
import { mockContactOptions } from "@/lib/admin/mock-data"

interface TaskDetailModalProps {
  task: Task | null
  comments: TaskComment[]
  isOpen: boolean
  onClose: () => void
  onUpdate?: (task: Partial<Task>) => void
  onDelete?: () => void
  onAddComment?: (content: string) => void
  onEditComment?: (commentId: string, content: string) => void
  onDeleteComment?: (commentId: string) => void
}

const statusOptions = [
  { value: "todo", label: "To Do", icon: Circle, color: "text-zinc-600" },
  { value: "in_progress", label: "In Progress", icon: Clock, color: "text-blue-600" },
  { value: "done", label: "Done", icon: CheckCircle2, color: "text-emerald-600" },
]

// Property card component for consistent styling
function PropertyCard({ 
  label, 
  children, 
}: { 
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">{label}</span>
      {children}
    </div>
  )
}

export function TaskDetailModal({
  task,
  comments,
  isOpen,
  onClose,
  onUpdate,
  onDelete,
  onAddComment,
  onEditComment,
  onDeleteComment,
}: TaskDetailModalProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [isEditingDescription, setIsEditingDescription] = useState(false)
  const [editDescription, setEditDescription] = useState("")
  const [datePickerOpen, setDatePickerOpen] = useState(false)

  // Reset editing state when task changes
  useEffect(() => {
    setIsEditingTitle(false)
    setIsEditingDescription(false)
  }, [task?.id])

  if (!task) return null

  const handleTitleSave = () => {
    if (editTitle.trim() && editTitle !== task.title) {
      onUpdate?.({ title: editTitle.trim() })
    }
    setIsEditingTitle(false)
  }

  const handleDescriptionSave = () => {
    if (editDescription !== task.description) {
      onUpdate?.({ description: editDescription.trim() || undefined })
    }
    setIsEditingDescription(false)
  }

  const handleStatusToggle = () => {
    const newStatus = task.status === "done" ? "todo" : "done"
    onUpdate?.({ 
      status: newStatus,
      completedAt: newStatus === "done" ? Date.now() : undefined 
    })
  }

  const handleContactChange = (contactId: string) => {
    if (contactId === "none") {
      onUpdate?.({ contactId: undefined, contactName: undefined })
    } else {
      const contact = mockContactOptions.find((c) => c.id === contactId)
      if (contact) {
        onUpdate?.({ contactId: contact.id, contactName: contact.name })
      }
    }
  }

  // Calculate progress
  const estimatedMs = task.estimatedMinutes * 60 * 1000
  const progress = estimatedMs > 0 ? Math.min((task.totalTimeSpentMs / estimatedMs) * 100, 100) : 0
  
  // Due date styling
  const dueDateGroup = task.dueDate ? getDueDateGroup(task.dueDate) : null
  const isOverdue = dueDateGroup === "overdue"

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Header with checkbox, title, and actions */}
        <div className="flex items-start gap-3 p-5 pb-4 border-b border-zinc-100">
          {/* Checkbox */}
          <button 
            onClick={handleStatusToggle}
            className="mt-0.5 flex-shrink-0 focus:outline-none"
          >
            {task.status === "done" ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-500 hover:text-emerald-600 transition-colors" />
            ) : (
              <Circle className="w-6 h-6 text-zinc-300 hover:text-zinc-400 transition-colors" />
            )}
          </button>

          {/* Title */}
          <div className="flex-1 min-w-0">
            {isEditingTitle ? (
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleTitleSave()
                  if (e.key === "Escape") setIsEditingTitle(false)
                }}
                className="text-lg font-semibold border-0 shadow-none px-0 h-auto focus-visible:ring-0"
                autoFocus
              />
            ) : (
              <h2
                className={cn(
                  "text-lg font-semibold cursor-pointer hover:text-zinc-600 transition-colors",
                  task.status === "done" && "line-through text-zinc-400"
                )}
                onClick={() => {
                  setEditTitle(task.title)
                  setIsEditingTitle(true)
                }}
              >
                {task.title}
              </h2>
            )}
          </div>

        </div>

        <div className="p-5 space-y-5">
          {/* Property Cards - 2x2 Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Row 1: Status + Owner */}
            <PropertyCard label="Status">
              <Select
                value={task.status}
                onValueChange={(value) => 
                  onUpdate?.({ 
                    status: value as Task["status"],
                    completedAt: value === "done" ? Date.now() : undefined
                  })
                }
              >
                <SelectTrigger className="w-full h-9 bg-zinc-50 border-zinc-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className={cn("flex items-center gap-2", option.color)}>
                        <option.icon className="w-4 h-4" />
                        {option.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </PropertyCard>

            <PropertyCard label="Owner">
              <Select
                value={task.ownerId || "unassigned"}
                onValueChange={(value) => {
                  const member = TEAM_MEMBERS.find((m) => m.id === value)
                  onUpdate?.({ 
                    ownerId: value === "unassigned" ? undefined : value,
                    ownerName: member?.name 
                  })
                }}
              >
                <SelectTrigger className="w-full h-9 bg-zinc-50 border-zinc-200">
                  <SelectValue placeholder="Unassigned" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <User className="w-4 h-4" />
                      Unassigned
                    </div>
                  </SelectItem>
                  {TEAM_MEMBERS.map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-zinc-300 flex items-center justify-center">
                          <span className="text-[9px] font-medium text-zinc-600">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                        {member.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </PropertyCard>

            {/* Row 2: Due Date + Contact */}
            <PropertyCard label="Due Date">
              <Button
                variant="outline"
                className={cn(
                  "w-full h-9 justify-start text-left font-normal bg-zinc-50 border-zinc-200",
                  !task.dueDate && "text-zinc-400",
                  isOverdue && "text-red-600 border-red-200 bg-red-50"
                )}
                onClick={() => setDatePickerOpen(!datePickerOpen)}
              >
                <CalendarDays className="mr-2 h-4 w-4 flex-shrink-0" />
                <span className="truncate">
                  {task.dueDate ? formatDueDate(task.dueDate) : "Set date"}
                </span>
              </Button>
            </PropertyCard>

            <PropertyCard label="Contact">
              <Select
                value={task.contactId || "none"}
                onValueChange={handleContactChange}
              >
                <SelectTrigger className="w-full h-9 bg-zinc-50 border-zinc-200">
                  <SelectValue placeholder="No contact" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Link2 className="w-4 h-4" />
                      No contact
                    </div>
                  </SelectItem>
                  {mockContactOptions.map((contact) => (
                    <SelectItem key={contact.id} value={contact.id}>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-[9px] font-medium text-blue-600">
                            {contact.name.charAt(0)}
                          </span>
                        </div>
                        <span className="truncate">{contact.name}</span>
                        <span className="text-zinc-400 text-xs truncate hidden sm:inline">
                          {contact.company}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </PropertyCard>
          </div>

          {/* Inline Date Picker Panel */}
          {datePickerOpen && (
            <DatePickerPanel
              value={task.dueDate}
              onChange={(timestamp) => {
                onUpdate?.({ dueDate: timestamp })
                setDatePickerOpen(false)
              }}
              onClose={() => setDatePickerOpen(false)}
            />
          )}

          {/* Time Tracking Section */}
          <div className="bg-zinc-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-zinc-700">Time Tracking</h4>
              <TimeEstimatePicker
                value={task.estimatedMinutes}
                onChange={(value) => onUpdate?.({ estimatedMinutes: value })}
                compact
              />
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{formatDuration(task.totalTimeSpentMs)} spent</span>
                <span>{task.estimatedMinutes}m estimated</span>
              </div>
              <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    progress < 75 ? "bg-emerald-500" : 
                    progress < 100 ? "bg-amber-500" : "bg-red-500"
                  )}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Timer */}
            {task.status !== "done" && (
              <TaskTimer
                taskId={task.id}
                estimatedMinutes={task.estimatedMinutes}
                totalTimeSpentMs={task.totalTimeSpentMs}
              />
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-medium text-zinc-700 mb-2">Description</h4>
            {isEditingDescription ? (
              <div className="space-y-2">
                <Textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Add a description..."
                  className="min-h-[100px] bg-white"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setIsEditingDescription(false)
                    if (e.key === "Enter" && e.metaKey) handleDescriptionSave()
                  }}
                />
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={handleDescriptionSave}>
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setIsEditingDescription(false)}
                  >
                    Cancel
                  </Button>
                  <span className="text-xs text-zinc-400 ml-auto">Cmd+Enter to save</span>
                </div>
              </div>
            ) : (
              <div
                className={cn(
                  "p-3 rounded-lg border border-dashed cursor-pointer transition-colors min-h-[60px]",
                  task.description
                    ? "border-transparent hover:border-zinc-200 hover:bg-zinc-50"
                    : "border-zinc-200 hover:border-zinc-300 bg-zinc-50"
                )}
                onClick={() => {
                  setEditDescription(task.description || "")
                  setIsEditingDescription(true)
                }}
              >
                {task.description ? (
                  <p className="text-sm text-zinc-600 whitespace-pre-wrap">
                    {task.description}
                  </p>
                ) : (
                  <p className="text-sm text-zinc-400">
                    Click to add a description...
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Comments */}
          <div>
            <h4 className="text-sm font-medium text-zinc-700 mb-3">
              Comments ({comments.length})
            </h4>
            <CommentThread
              comments={comments}
              onAddComment={onAddComment}
              onEditComment={onEditComment}
              onDeleteComment={onDeleteComment}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
