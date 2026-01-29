"use client"

import { useState, useMemo } from "react"
import { ChevronDown, ChevronRight, MoreHorizontal, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface Column<T> {
  key: keyof T | string
  header: string
  width?: string
  render?: (value: unknown, row: T) => React.ReactNode
}

export interface GroupedTableProps<T extends { id: string }> {
  data: T[]
  columns: Column<T>[]
  groupBy: keyof T
  groupLabels?: Record<string, string>
  groupColors?: Record<string, string>
  onRowClick?: (row: T) => void
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
}

function GroupHeader({
  label,
  count,
  isOpen,
  onToggle,
  color,
}: {
  label: string
  count: number
  isOpen: boolean
  onToggle: () => void
  color?: string
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-2 px-4 py-2.5 bg-zinc-50 hover:bg-zinc-100 border-b border-zinc-200 transition-colors text-left"
    >
      <span className="text-zinc-400">
        {isOpen ? (
          <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
      </span>
      <span
        className={cn(
          "inline-flex items-center gap-2 text-sm font-medium",
          color || "text-zinc-700"
        )}
      >
        {label}
        <span className="text-xs font-normal text-zinc-400 bg-zinc-200 px-1.5 py-0.5 rounded">
          {count}
        </span>
      </span>
    </button>
  )
}

function TableRow<T extends { id: string }>({
  row,
  columns,
  onRowClick,
  onEdit,
  onDelete,
}: {
  row: T
  columns: Column<T>[]
  onRowClick?: (row: T) => void
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
}) {
  return (
    <div
      className={cn(
        "flex items-center border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors group",
        onRowClick && "cursor-pointer"
      )}
      onClick={() => onRowClick?.(row)}
    >
      {columns.map((column, idx) => {
        const value = column.key.toString().includes(".")
          ? column.key.toString().split(".").reduce((obj, key) => (obj as Record<string, unknown>)?.[key], row as unknown)
          : (row as Record<string, unknown>)[column.key as string]

        return (
          <div
            key={column.key.toString()}
            className={cn(
              "px-4 py-3 text-sm",
              idx === 0 ? "font-medium text-zinc-900" : "text-zinc-600",
              column.width || "flex-1"
            )}
            style={column.width ? { width: column.width, flexShrink: 0 } : undefined}
          >
            {column.render ? column.render(value, row) : String(value ?? "")}
          </div>
        )
      })}
      
      {/* Actions */}
      {(onEdit || onDelete) && (
        <div className="w-12 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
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
              {onEdit && (
                <DropdownMenuItem onClick={() => onEdit(row)}>
                  Edit
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem 
                  onClick={() => onDelete(row)}
                  className="text-red-600"
                >
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  )
}

export function GroupedTable<T extends { id: string }>({
  data,
  columns,
  groupBy,
  groupLabels = {},
  groupColors = {},
  onRowClick,
  onEdit,
  onDelete,
}: GroupedTableProps<T>) {
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set())

  // Group data
  const groups = useMemo(() => {
    const grouped = new Map<string, T[]>()
    
    data.forEach((item) => {
      const groupKey = String((item as Record<string, unknown>)[groupBy as string] ?? "Other")
      if (!grouped.has(groupKey)) {
        grouped.set(groupKey, [])
      }
      grouped.get(groupKey)!.push(item)
    })

    return grouped
  }, [data, groupBy])

  // Initialize all groups as open
  useMemo(() => {
    if (openGroups.size === 0) {
      setOpenGroups(new Set(groups.keys()))
    }
  }, [groups, openGroups.size])

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  return (
    <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden">
      {/* Table Header */}
      <div className="flex items-center border-b border-zinc-200 bg-white sticky top-0 z-10">
        {columns.map((column) => (
          <div
            key={column.key.toString()}
            className={cn(
              "px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wide",
              column.width || "flex-1"
            )}
            style={column.width ? { width: column.width, flexShrink: 0 } : undefined}
          >
            {column.header}
          </div>
        ))}
        {(onEdit || onDelete) && <div className="w-12" />}
      </div>

      {/* Groups */}
      {Array.from(groups.entries()).map(([groupKey, items]) => (
        <div key={groupKey}>
          <GroupHeader
            label={groupLabels[groupKey] || groupKey}
            count={items.length}
            isOpen={openGroups.has(groupKey)}
            onToggle={() => toggleGroup(groupKey)}
            color={groupColors[groupKey]}
          />
          
          {openGroups.has(groupKey) && (
            <div>
              {items.map((row) => (
                <TableRow
                  key={row.id}
                  row={row}
                  columns={columns}
                  onRowClick={onRowClick}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Empty state */}
      {groups.size === 0 && (
        <div className="px-4 py-12 text-center text-zinc-400 text-sm">
          No data to display
        </div>
      )}
    </div>
  )
}

// Utility components for common cell renders
export function LinkedInCell({ url }: { url?: string }) {
  if (!url) return <span className="text-zinc-300">—</span>
  
  return (
    <a
      href={url.startsWith("http") ? url : `https://linkedin.com/in/${url}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 hover:underline"
    >
      <ExternalLink className="w-3 h-3" />
      <span className="truncate max-w-[120px]">
        {url.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "")}
      </span>
    </a>
  )
}

export function StatusBadge({ 
  status, 
  variant = "default" 
}: { 
  status: string
  variant?: "default" | "success" | "warning" | "error" | "info"
}) {
  const colors = {
    default: "bg-zinc-100 text-zinc-700",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
    error: "bg-red-50 text-red-700",
    info: "bg-blue-50 text-blue-700",
  }

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
      colors[variant]
    )}>
      {status}
    </span>
  )
}

export function SectorBadge({ sector }: { sector: string }) {
  const colors: Record<string, string> = {
    fintech: "bg-purple-50 text-purple-700",
    agriculture: "bg-green-50 text-green-700",
    mining: "bg-orange-50 text-orange-700",
    infrastructure: "bg-blue-50 text-blue-700",
    energy: "bg-yellow-50 text-yellow-700",
    banking: "bg-indigo-50 text-indigo-700",
    media: "bg-pink-50 text-pink-700",
    tech: "bg-cyan-50 text-cyan-700",
    tourism: "bg-teal-50 text-teal-700",
    logistics: "bg-slate-100 text-slate-700",
  }

  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize",
      colors[sector.toLowerCase()] || "bg-zinc-100 text-zinc-700"
    )}>
      {sector}
    </span>
  )
}
