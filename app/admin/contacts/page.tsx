"use client"

import { useState } from "react"
import { Plus, Search, Filter, Download } from "lucide-react"
import { 
  GroupedTable, 
  LinkedInCell, 
  SectorBadge,
  StatusBadge,
  type Column 
} from "@/components/admin/grouped-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Mock data - Tanzania business contacts
const mockContacts = [
  // Interview Targets
  {
    id: "1",
    name: "Ruth Zaipuna",
    company: "NMB Bank Plc",
    title: "Chief Executive Officer",
    sector: "Banking",
    type: "interview_target",
    status: "prospect",
    linkedin: "ruth-zaipuna-3037b133",
    location: "Dar es Salaam",
  },
  {
    id: "2",
    name: "Sabrina Mohamedali",
    company: "Azam Media (Azam TV)",
    title: "Chief Executive Officer",
    sector: "Media",
    type: "interview_target",
    status: "contacted",
    linkedin: "sabrina-mohamedali-a66a48",
    location: "Dar es Salaam",
  },
  {
    id: "3",
    name: "Mwasi Wilmore",
    company: "Ubongo",
    title: "Chief Executive Officer",
    sector: "Tech",
    type: "interview_target",
    status: "scheduled",
    linkedin: "mwasi-wilmore-86477523",
    location: "Dar es Salaam",
  },
  {
    id: "4",
    name: "Miqdaad Kassam",
    company: "SOLV",
    title: "Chief Executive Officer",
    sector: "Tech",
    type: "interview_target",
    status: "completed",
    linkedin: "miqdaad-kassam",
    location: "Dar es Salaam",
  },
  {
    id: "5",
    name: "Julius Ruwaichi",
    company: "Selcom Microfinance Bank",
    title: "Chief Executive Officer",
    sector: "Fintech",
    type: "interview_target",
    status: "prospect",
    linkedin: "julius-ruwaichi-fcca-0656892b",
    location: "Dar es Salaam",
  },
  {
    id: "6",
    name: "Jack Langworthy",
    company: "Maua Mazuri",
    title: "Chief Executive Officer",
    sector: "Agriculture",
    type: "interview_target",
    status: "contacted",
    linkedin: "langworthyjack",
    location: "Arusha",
  },
  {
    id: "7",
    name: "Nuzulack Dausen",
    company: "Nukta Africa",
    title: "Chief Executive Officer",
    sector: "Media",
    type: "interview_target",
    status: "prospect",
    linkedin: "nuzulack-dausen-76966980",
    location: "Dar es Salaam",
  },
  // Sources
  {
    id: "8",
    name: "George Shumbusho",
    company: "Tanzania Securities Limited",
    title: "Financial Markets Specialist",
    sector: "Banking",
    type: "source",
    status: "active",
    linkedin: "george-shumbusho-49775184",
    location: "Dar es Salaam",
  },
  {
    id: "9",
    name: "Godfrey Malekano",
    company: "Tanzania Mercantile Exchange",
    title: "Director of Market Supervision",
    sector: "Banking",
    type: "source",
    status: "active",
    linkedin: "godfrey-malekano-366b09307",
    location: "Dar es Salaam",
  },
  // Sponsors
  {
    id: "10",
    name: "Kevin Dhillon",
    company: "Dhillon Business Solution Ltd",
    title: "Chief Executive Officer",
    sector: "Consulting",
    type: "sponsor",
    status: "prospect",
    linkedin: "kevin-dhillon-a3063957",
    location: "Dar es Salaam",
  },
  {
    id: "11",
    name: "Umesh Puri",
    company: "Howden Insurance Brokers",
    title: "Chief Executive Officer",
    sector: "Insurance",
    type: "sponsor",
    status: "contacted",
    linkedin: "umesh-puri-7757a911",
    location: "Dar es Salaam",
  },
  // Contributors
  {
    id: "12",
    name: "Laly Lichtenfeld",
    company: "African People & Wildlife",
    title: "Co-Founder and CEO",
    sector: "Conservation",
    type: "contributor",
    status: "active",
    linkedin: "laly-lichtenfeld-95338926",
    location: "Arusha",
  },
]

type Contact = typeof mockContacts[0]

const typeLabels: Record<string, string> = {
  interview_target: "Interview Targets",
  source: "Sources",
  sponsor: "Sponsors",
  contributor: "Contributors",
}

const statusVariants: Record<string, "default" | "success" | "warning" | "info"> = {
  prospect: "default",
  contacted: "info",
  scheduled: "warning",
  completed: "success",
  active: "success",
  declined: "default",
}

const columns: Column<Contact>[] = [
  {
    key: "name",
    header: "Name",
    width: "200px",
  },
  {
    key: "company",
    header: "Company",
    width: "180px",
  },
  {
    key: "title",
    header: "Title",
  },
  {
    key: "sector",
    header: "Sector",
    width: "120px",
    render: (value) => <SectorBadge sector={String(value)} />,
  },
  {
    key: "status",
    header: "Status",
    width: "100px",
    render: (value) => (
      <StatusBadge 
        status={String(value)} 
        variant={statusVariants[String(value)] || "default"} 
      />
    ),
  },
  {
    key: "linkedin",
    header: "LinkedIn",
    width: "150px",
    render: (value) => <LinkedInCell url={String(value)} />,
  },
  {
    key: "location",
    header: "Location",
    width: "120px",
  },
]

export default function ContactsPage() {
  const [search, setSearch] = useState("")
  const [groupBy, setGroupBy] = useState<"type" | "sector" | "status">("type")
  const [contacts] = useState(mockContacts)

  // Filter contacts by search
  const filteredContacts = contacts.filter((contact) => {
    if (!search) return true
    const searchLower = search.toLowerCase()
    return (
      contact.name.toLowerCase().includes(searchLower) ||
      contact.company.toLowerCase().includes(searchLower) ||
      contact.sector.toLowerCase().includes(searchLower)
    )
  })

  const groupLabels = groupBy === "type" ? typeLabels : {}

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Contacts</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {contacts.length} contacts in your CRM
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Contact
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <Input
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-500">Group by:</span>
          <Select value={groupBy} onValueChange={(v) => setGroupBy(v as typeof groupBy)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="type">Type</SelectItem>
              <SelectItem value="sector">Sector</SelectItem>
              <SelectItem value="status">Status</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
        
        <Button variant="outline" size="icon">
          <Download className="w-4 h-4" />
        </Button>
      </div>

      {/* Table */}
      <GroupedTable
        data={filteredContacts}
        columns={columns}
        groupBy={groupBy}
        groupLabels={groupLabels}
        onRowClick={(row) => console.log("Clicked:", row)}
        onEdit={(row) => console.log("Edit:", row)}
        onDelete={(row) => console.log("Delete:", row)}
      />
    </div>
  )
}
