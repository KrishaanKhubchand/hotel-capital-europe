import type { Task, TaskComment, TaskTimeEntry } from "./types"

// Contact type for task linking
export interface ContactOption {
  id: string
  name: string
  company: string
}

// Mock contacts for task linking
export const mockContactOptions: ContactOption[] = [
  { id: "1", name: "Ruth Zaipuna", company: "NMB Bank Plc" },
  { id: "2", name: "Sabrina Mohamedali", company: "Azam Media" },
  { id: "3", name: "Mwasi Wilmore", company: "Ubongo" },
  { id: "4", name: "Miqdaad Kassam", company: "SOLV" },
  { id: "5", name: "Julius Ruwaichi", company: "Selcom Microfinance" },
  { id: "6", name: "Jack Langworthy", company: "Maua Mazuri" },
  { id: "7", name: "Nuzulack Dausen", company: "Nukta Africa" },
  { id: "8", name: "George Shumbusho", company: "Tanzania Securities" },
  { id: "9", name: "Godfrey Malekano", company: "Tanzania Mercantile Exchange" },
  { id: "10", name: "Kevin Dhillon", company: "Dhillon Business Solution" },
  { id: "11", name: "Umesh Puri", company: "Howden Insurance" },
  { id: "12", name: "Laly Lichtenfeld", company: "African People & Wildlife" },
]

// Mock tasks data
export const mockTasks: Task[] = [
  // To Do
  {
    id: "task-1",
    title: "Follow up with Ruth Zaipuna",
    description: "Send LinkedIn message about TBJ interview. Reference NMB's recent expansion.",
    contactId: "1",
    contactName: "Ruth Zaipuna",
    status: "todo",
    ownerId: "krish",
    ownerName: "Krish",
    estimatedMinutes: 5,
    totalTimeSpentMs: 0,
    dueDate: Date.now() + 1000 * 60 * 60 * 6, // Today (6 hours from now)
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: "task-2",
    title: "Research Azam Media background",
    description: "Prepare background notes for Sabrina Mohamedali interview.",
    contactId: "2",
    contactName: "Sabrina Mohamedali",
    status: "todo",
    ownerId: "intern1",
    ownerName: "Intern 1",
    estimatedMinutes: 30,
    totalTimeSpentMs: 0,
    dueDate: Date.now() + 1000 * 60 * 60 * 24, // Tomorrow
    createdAt: Date.now() - 1000 * 60 * 60 * 4,
  },
  {
    id: "task-3",
    title: "Draft interview questions for Ubongo",
    description: "Focus on EdTech in Tanzania, expansion plans, impact metrics.",
    contactId: "3",
    contactName: "Mwasi Wilmore",
    status: "todo",
    ownerId: "krish",
    ownerName: "Krish",
    estimatedMinutes: 15,
    totalTimeSpentMs: 0,
    dueDate: Date.now() + 1000 * 60 * 60 * 24 * 3, // 3 days
    createdAt: Date.now() - 1000 * 60 * 60 * 6,
  },
  {
    id: "task-4",
    title: "Update CRM with new Apollo contacts",
    description: "Import the 50 new Tanzania CEOs from Apollo search.",
    status: "todo",
    ownerId: "intern2",
    ownerName: "Intern 2",
    estimatedMinutes: 10,
    totalTimeSpentMs: 0,
    dueDate: Date.now() - 1000 * 60 * 60 * 24, // Overdue (yesterday)
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
  },
  {
    id: "task-9",
    title: "Send newsletter draft to subscribers",
    description: "Weekly newsletter with top stories.",
    status: "todo",
    ownerId: "krish",
    ownerName: "Krish",
    estimatedMinutes: 15,
    totalTimeSpentMs: 0,
    // No due date
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
  },
  // In Progress
  {
    id: "task-5",
    title: "Prepare Miqdaad Kassam article",
    description: "Write up the SOLV interview into article format.",
    contactId: "4",
    contactName: "Miqdaad Kassam",
    status: "in_progress",
    ownerId: "krish",
    ownerName: "Krish",
    estimatedMinutes: 60,
    totalTimeSpentMs: 1000 * 60 * 25, // 25 minutes spent
    dueDate: Date.now() + 1000 * 60 * 60 * 4, // Today
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "task-6",
    title: "Schedule call with Jack Langworthy",
    description: "He responded positively. Propose times for next week.",
    contactId: "6",
    contactName: "Jack Langworthy",
    status: "in_progress",
    ownerId: "intern1",
    ownerName: "Intern 1",
    estimatedMinutes: 5,
    totalTimeSpentMs: 1000 * 60 * 2, // 2 minutes spent
    dueDate: Date.now() + 1000 * 60 * 60 * 24 * 5, // This week
    createdAt: Date.now() - 1000 * 60 * 60 * 12,
  },
  // Done
  {
    id: "task-7",
    title: "Complete George Alande interview",
    description: "Jubilee Insurance CEO interview completed and recorded.",
    contactId: "10",
    contactName: "George Alande",
    status: "done",
    ownerId: "krish",
    ownerName: "Krish",
    estimatedMinutes: 45,
    totalTimeSpentMs: 1000 * 60 * 52, // 52 minutes
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
    completedAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "task-8",
    title: "Set up admin CRM prototype",
    description: "Build the initial CRM UI with mock data.",
    status: "done",
    ownerId: "krish",
    ownerName: "Krish",
    estimatedMinutes: 120,
    totalTimeSpentMs: 1000 * 60 * 95, // 95 minutes
    createdAt: Date.now() - 1000 * 60 * 60 * 72,
    completedAt: Date.now() - 1000 * 60 * 60 * 2,
  },
]

// Mock comments
export const mockTaskComments: TaskComment[] = [
  {
    id: "comment-1",
    taskId: "task-5",
    content: "Started the draft. Focusing on the AI/automation angle.",
    authorName: "Krish",
    createdAt: Date.now() - 1000 * 60 * 60 * 20,
  },
  {
    id: "comment-2",
    taskId: "task-5",
    content: "Added quotes from the interview. Need to fact-check the revenue figures.",
    authorName: "Krish",
    createdAt: Date.now() - 1000 * 60 * 60 * 4,
  },
  {
    id: "comment-3",
    taskId: "task-6",
    content: "He prefers mornings. Proposed Tuesday 10am or Wednesday 9am.",
    authorName: "Krish",
    createdAt: Date.now() - 1000 * 60 * 60 * 6,
  },
  {
    id: "comment-4",
    taskId: "task-1",
    content: "Found her LinkedIn. She's active and posts about banking innovation.",
    authorName: "Krish",
    createdAt: Date.now() - 1000 * 60 * 30,
  },
]

// Mock time entries
export const mockTimeEntries: TaskTimeEntry[] = [
  {
    id: "entry-1",
    taskId: "task-5",
    startedAt: Date.now() - 1000 * 60 * 60 * 24,
    endedAt: Date.now() - 1000 * 60 * 60 * 24 + 1000 * 60 * 15,
    durationMs: 1000 * 60 * 15,
  },
  {
    id: "entry-2",
    taskId: "task-5",
    startedAt: Date.now() - 1000 * 60 * 60 * 4,
    endedAt: Date.now() - 1000 * 60 * 60 * 4 + 1000 * 60 * 10,
    durationMs: 1000 * 60 * 10,
  },
  {
    id: "entry-3",
    taskId: "task-6",
    startedAt: Date.now() - 1000 * 60 * 60 * 6,
    endedAt: Date.now() - 1000 * 60 * 60 * 6 + 1000 * 60 * 2,
    durationMs: 1000 * 60 * 2,
  },
]

// Helper to get comments for a task
export function getTaskComments(taskId: string): TaskComment[] {
  return mockTaskComments
    .filter((c) => c.taskId === taskId)
    .sort((a, b) => a.createdAt - b.createdAt)
}

// Helper to get time entries for a task
export function getTaskTimeEntries(taskId: string): TaskTimeEntry[] {
  return mockTimeEntries
    .filter((e) => e.taskId === taskId)
    .sort((a, b) => a.startedAt - b.startedAt)
}
