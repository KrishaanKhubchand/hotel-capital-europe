// CRM Types

export interface Contact {
  id: string
  name: string
  company: string
  title: string
  sector: string
  type: "interview_target" | "source" | "sponsor" | "contributor"
  status: string
  linkedin?: string
  email?: string
  location?: string
  notes?: string
  createdAt: number
  updatedAt: number
}

export interface Task {
  id: string
  title: string
  description?: string
  contactId?: string
  contactName?: string  // Denormalized for display
  
  // Status
  status: "todo" | "in_progress" | "done"
  
  // Owner
  ownerId?: string
  ownerName?: string  // "Krish", "Intern 1", etc.
  
  // Time tracking
  estimatedMinutes: number
  totalTimeSpentMs: number  // Sum of all time entries
  
  // Scheduling
  dueDate?: number
  
  // Metadata
  createdAt: number
  completedAt?: number
}

// Team members for owner assignment
export const TEAM_MEMBERS = [
  { id: "krish", name: "Krish" },
  { id: "intern1", name: "Intern 1" },
  { id: "intern2", name: "Intern 2" },
] as const

// Due date grouping helpers
export type DueDateGroup = "overdue" | "today" | "tomorrow" | "this_week" | "later" | "no_date"

export function getDueDateGroup(dueDate?: number): DueDateGroup {
  if (!dueDate) return "no_date"
  
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
  const due = new Date(dueDate)
  
  if (due < today) return "overdue"
  if (due < tomorrow) return "today"
  if (due < new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000)) return "tomorrow"
  if (due < nextWeek) return "this_week"
  return "later"
}

export const DUE_DATE_GROUP_CONFIG: Record<DueDateGroup, { label: string; color: string; order: number }> = {
  overdue: { label: "Overdue", color: "text-red-600", order: 0 },
  today: { label: "Today", color: "text-amber-600", order: 1 },
  tomorrow: { label: "Tomorrow", color: "text-blue-600", order: 2 },
  this_week: { label: "This Week", color: "text-zinc-600", order: 3 },
  later: { label: "Later", color: "text-zinc-500", order: 4 },
  no_date: { label: "No Due Date", color: "text-zinc-400", order: 5 },
}

export function formatDueDate(timestamp?: number): string {
  if (!timestamp) return "—"
  
  const group = getDueDateGroup(timestamp)
  if (group === "overdue") {
    const days = Math.ceil((Date.now() - timestamp) / (24 * 60 * 60 * 1000))
    return days === 1 ? "Yesterday" : `${days}d overdue`
  }
  if (group === "today") return "Today"
  if (group === "tomorrow") return "Tomorrow"
  
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export interface TaskTimeEntry {
  id: string
  taskId: string
  startedAt: number
  endedAt?: number  // null if timer is running
  durationMs?: number  // computed when stopped
}

export interface TaskComment {
  id: string
  taskId: string
  content: string
  authorName: string
  createdAt: number
  updatedAt?: number
}

// Time estimate presets in minutes
export const TIME_ESTIMATE_PRESETS = [2, 5, 10, 15, 30, 60, 120] as const

export function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

export function formatEstimate(minutes: number): string {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }
  return `${minutes}m`
}

export function getNextEstimate(current: number, direction: "up" | "down"): number {
  const index = TIME_ESTIMATE_PRESETS.indexOf(current as typeof TIME_ESTIMATE_PRESETS[number])
  
  if (index === -1) {
    // Find closest preset
    const closest = TIME_ESTIMATE_PRESETS.reduce((prev, curr) =>
      Math.abs(curr - current) < Math.abs(prev - current) ? curr : prev
    )
    return closest
  }
  
  if (direction === "up") {
    return TIME_ESTIMATE_PRESETS[Math.min(index + 1, TIME_ESTIMATE_PRESETS.length - 1)]
  } else {
    return TIME_ESTIMATE_PRESETS[Math.max(index - 1, 0)]
  }
}
