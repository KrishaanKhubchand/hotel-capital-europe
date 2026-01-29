"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface DatePickerPanelProps {
  value?: number // timestamp
  onChange: (timestamp: number | undefined) => void
  onClose?: () => void
}

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

// Quick pick options
function getQuickPicks() {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
  const in2Weeks = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000)

  return [
    { label: "Today", date: today },
    { label: "Tomorrow", date: tomorrow },
    { label: "Next Week", date: nextWeek },
    { label: "In 2 Weeks", date: in2Weeks },
  ]
}

function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  )
}

export function DatePickerPanel({ value, onChange, onClose }: DatePickerPanelProps) {
  const selectedDate = value ? new Date(value) : null
  const [viewMonth, setViewMonth] = useState(() => {
    if (selectedDate) {
      return new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
    }
    return new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  })

  const quickPicks = useMemo(() => getQuickPicks(), [])
  const today = new Date()

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear()
    const month = viewMonth.getMonth()
    
    // First day of month
    const firstDay = new Date(year, month, 1)
    const startDayOfWeek = firstDay.getDay()
    
    // Last day of month
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    
    // Build calendar grid (6 rows x 7 cols = 42 cells)
    const days: (Date | null)[] = []
    
    // Fill in empty cells before first day
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null)
    }
    
    // Fill in days of month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day, 23, 59, 59, 999))
    }
    
    // Fill remaining cells
    while (days.length < 42) {
      days.push(null)
    }
    
    return days
  }, [viewMonth])

  const handleDateClick = (date: Date) => {
    onChange(date.getTime())
    onClose?.()
  }

  const handleQuickPick = (date: Date) => {
    onChange(date.getTime())
    onClose?.()
  }

  const handleClear = () => {
    onChange(undefined)
    onClose?.()
  }

  const goToPrevMonth = () => {
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
  }

  const goToNextMonth = () => {
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))
  }

  return (
    <div className="bg-white border border-zinc-200 rounded-lg shadow-lg p-3 mt-2">
      {/* Quick Picks */}
      <div className="flex flex-wrap gap-1.5 mb-3 pb-3 border-b border-zinc-100">
        {quickPicks.map((pick) => (
          <Button
            key={pick.label}
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            onClick={() => handleQuickPick(pick.date)}
          >
            {pick.label}
          </Button>
        ))}
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={goToPrevMonth}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium">
          {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={goToNextMonth}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-0 mb-1">
        {DAYS.map((day) => (
          <div
            key={day}
            className="h-7 flex items-center justify-center text-xs text-zinc-400 font-medium"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-0">
        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={index} className="h-7" />
          }

          const isSelected = selectedDate && isSameDay(date, selectedDate)
          const isToday = isSameDay(date, today)
          const isPast = date < today && !isSameDay(date, today)

          return (
            <button
              key={index}
              onClick={() => handleDateClick(date)}
              className={cn(
                "h-7 w-full flex items-center justify-center text-sm rounded transition-colors",
                "hover:bg-zinc-100",
                isSelected && "bg-zinc-900 text-white hover:bg-zinc-800",
                isToday && !isSelected && "bg-zinc-100 font-medium",
                isPast && !isSelected && "text-zinc-400"
              )}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      {/* Clear Button */}
      {value && (
        <div className="mt-3 pt-3 border-t border-zinc-100">
          <Button
            variant="ghost"
            size="sm"
            className="w-full h-8 text-zinc-500"
            onClick={handleClear}
          >
            <X className="w-3 h-3 mr-1" />
            Clear date
          </Button>
        </div>
      )}
    </div>
  )
}
