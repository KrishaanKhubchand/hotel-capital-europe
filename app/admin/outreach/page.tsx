"use client"

import { useState } from "react"
import { Plus, Search, Calendar, Mail, MessageSquare, Phone, CheckSquare } from "lucide-react"
import { 
  GroupedTable, 
  LinkedInCell, 
  SectorBadge,
  type Column 
} from "@/components/admin/grouped-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Pipeline stages for guest outreach
const pipelineStages = [
  { key: "prospect", label: "Prospects", color: "text-zinc-600" },
  { key: "contacted", label: "Contacted", color: "text-blue-600" },
  { key: "responded", label: "Responded", color: "text-purple-600" },
  { key: "scheduled", label: "Scheduled", color: "text-amber-600" },
  { key: "completed", label: "Completed", color: "text-emerald-600" },
  { key: "published", label: "Published", color: "text-green-600" },
]

// Mock outreach data
const mockOutreach = [
  // Prospects
  {
    id: "1",
    name: "Ruth Zaipuna",
    company: "NMB Bank Plc",
    title: "Chief Executive Officer",
    sector: "Banking",
    stage: "prospect",
    linkedin: "ruth-zaipuna-3037b133",
    priority: "high",
    addedAt: "2026-01-25",
    lastContact: null,
    notes: "Major bank CEO - high priority for launch interview",
  },
  {
    id: "2",
    name: "Julius Ruwaichi",
    company: "Selcom Microfinance Bank",
    title: "Chief Executive Officer",
    sector: "Fintech",
    stage: "prospect",
    linkedin: "julius-ruwaichi-fcca-0656892b",
    priority: "high",
    addedAt: "2026-01-26",
    lastContact: null,
    notes: "Fintech leader - good for banking/fintech crossover story",
  },
  {
    id: "3",
    name: "Nuzulack Dausen",
    company: "Nukta Africa",
    title: "Chief Executive Officer",
    sector: "Media",
    stage: "prospect",
    linkedin: "nuzulack-dausen-76966980",
    priority: "medium",
    addedAt: "2026-01-27",
    lastContact: null,
    notes: "Fellow media company - could be collaboration opportunity",
  },
  // Contacted
  {
    id: "4",
    name: "Sabrina Mohamedali",
    company: "Azam Media (Azam TV)",
    title: "Chief Executive Officer",
    sector: "Media",
    stage: "contacted",
    linkedin: "sabrina-mohamedali-a66a48",
    priority: "high",
    addedAt: "2026-01-20",
    lastContact: "2026-01-24",
    notes: "Sent LinkedIn message Jan 24. Major media player.",
  },
  {
    id: "5",
    name: "Jack Langworthy",
    company: "Maua Mazuri",
    title: "Chief Executive Officer",
    sector: "Agriculture",
    stage: "contacted",
    linkedin: "langworthyjack",
    priority: "medium",
    addedAt: "2026-01-22",
    lastContact: "2026-01-26",
    notes: "Emailed via company website. Agtech story.",
  },
  // Responded
  {
    id: "6",
    name: "Laly Lichtenfeld",
    company: "African People & Wildlife",
    title: "Co-Founder and CEO",
    sector: "Conservation",
    stage: "responded",
    linkedin: "laly-lichtenfeld-95338926",
    priority: "medium",
    addedAt: "2026-01-18",
    lastContact: "2026-01-27",
    notes: "Interested! Waiting to confirm date. Conservation/tourism angle.",
  },
  // Scheduled
  {
    id: "7",
    name: "Mwasi Wilmore",
    company: "Ubongo",
    title: "Chief Executive Officer",
    sector: "Tech",
    stage: "scheduled",
    linkedin: "mwasi-wilmore-86477523",
    priority: "high",
    addedAt: "2026-01-15",
    lastContact: "2026-01-26",
    scheduledDate: "2026-02-03",
    notes: "Confirmed for Feb 3rd, 2pm EAT. EdTech story.",
  },
  {
    id: "8",
    name: "Geophrey Tenganamba",
    company: "MazaoHub",
    title: "Co-Founder",
    sector: "Agriculture",
    stage: "scheduled",
    linkedin: "geophrey-tenganamba-b6541137",
    priority: "medium",
    addedAt: "2026-01-16",
    lastContact: "2026-01-25",
    scheduledDate: "2026-02-05",
    notes: "Feb 5th, 10am EAT. Precision agriculture story.",
  },
  // Completed
  {
    id: "9",
    name: "Miqdaad Kassam",
    company: "SOLV",
    title: "Chief Executive Officer",
    sector: "Tech",
    stage: "completed",
    linkedin: "miqdaad-kassam",
    priority: "high",
    addedAt: "2026-01-10",
    lastContact: "2026-01-24",
    completedDate: "2026-01-24",
    notes: "Great interview. AI/automation in African business.",
  },
  // Published
  {
    id: "10",
    name: "George Alande",
    company: "Jubilee Insurance",
    title: "Chief Executive Officer",
    sector: "Insurance",
    stage: "published",
    linkedin: "george-alande-3bb25382",
    priority: "high",
    addedAt: "2026-01-05",
    lastContact: "2026-01-20",
    completedDate: "2026-01-18",
    publishedDate: "2026-01-22",
    articleSlug: "jubilee-insurance-ceo-interview",
    notes: "Published! First TBJ CEO interview.",
  },
]

type OutreachContact = typeof mockOutreach[0]

const stageLabels = Object.fromEntries(
  pipelineStages.map((s) => [s.key, s.label])
)

const stageColors = Object.fromEntries(
  pipelineStages.map((s) => [s.key, s.color])
)

function PriorityBadge({ priority }: { priority: string }) {
  const colors = {
    high: "bg-red-50 text-red-700 border-red-200",
    medium: "bg-amber-50 text-amber-700 border-amber-200",
    low: "bg-zinc-50 text-zinc-600 border-zinc-200",
  }
  
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
      colors[priority as keyof typeof colors] || colors.low
    )}>
      {priority}
    </span>
  )
}

function DateCell({ date, label }: { date?: string | null; label?: string }) {
  if (!date) return <span className="text-zinc-300">—</span>
  
  const formatted = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
  
  return (
    <span className="text-zinc-600">
      {label && <span className="text-zinc-400 text-xs mr-1">{label}</span>}
      {formatted}
    </span>
  )
}

const columns: Column<OutreachContact>[] = [
  {
    key: "name",
    header: "Name",
    width: "180px",
  },
  {
    key: "company",
    header: "Company",
    width: "160px",
  },
  {
    key: "sector",
    header: "Sector",
    width: "110px",
    render: (value) => <SectorBadge sector={String(value)} />,
  },
  {
    key: "priority",
    header: "Priority",
    width: "90px",
    render: (value) => <PriorityBadge priority={String(value)} />,
  },
  {
    key: "lastContact",
    header: "Last Contact",
    width: "110px",
    render: (value) => <DateCell date={value as string | null} />,
  },
  {
    key: "linkedin",
    header: "LinkedIn",
    width: "140px",
    render: (value) => <LinkedInCell url={String(value)} />,
  },
  {
    key: "notes",
    header: "Notes",
    render: (value) => (
      <span className="text-zinc-500 text-sm truncate block max-w-[300px]" title={String(value)}>
        {String(value)}
      </span>
    ),
  },
]

export default function OutreachPage() {
  const [search, setSearch] = useState("")
  const [outreach] = useState(mockOutreach)

  // Filter by search
  const filteredOutreach = outreach.filter((item) => {
    if (!search) return true
    const searchLower = search.toLowerCase()
    return (
      item.name.toLowerCase().includes(searchLower) ||
      item.company.toLowerCase().includes(searchLower) ||
      item.sector.toLowerCase().includes(searchLower)
    )
  })

  // Calculate stage counts
  const stageCounts = pipelineStages.map((stage) => ({
    ...stage,
    count: outreach.filter((o) => o.stage === stage.key).length,
  }))

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Guest Outreach</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Track your interview pipeline from prospect to published
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Prospect
        </Button>
      </div>

      {/* Pipeline Summary */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {stageCounts.map((stage, idx) => (
          <div key={stage.key} className="flex items-center">
            <div className="flex items-center gap-2 px-3 py-2 bg-white border border-zinc-200 rounded-lg min-w-fit">
              <span className={cn("text-sm font-medium", stage.color)}>
                {stage.label}
              </span>
              <span className="text-xs text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded">
                {stage.count}
              </span>
            </div>
            {idx < stageCounts.length - 1 && (
              <div className="w-4 h-px bg-zinc-300 mx-1" />
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm text-zinc-500">Quick log:</span>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
          <Mail className="w-3.5 h-3.5" />
          Email Sent
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
          <MessageSquare className="w-3.5 h-3.5" />
          LinkedIn Message
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
          <Phone className="w-3.5 h-3.5" />
          Call
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs">
          <Calendar className="w-3.5 h-3.5" />
          Schedule Interview
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs" asChild>
          <a href="/admin/tasks">
            <CheckSquare className="w-3.5 h-3.5" />
            View Tasks
          </a>
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <Input
            placeholder="Search prospects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Table grouped by pipeline stage */}
      <GroupedTable
        data={filteredOutreach}
        columns={columns}
        groupBy="stage"
        groupLabels={stageLabels}
        groupColors={stageColors}
        onRowClick={(row) => console.log("Clicked:", row)}
        onEdit={(row) => console.log("Edit:", row)}
        onDelete={(row) => console.log("Delete:", row)}
      />
    </div>
  )
}
