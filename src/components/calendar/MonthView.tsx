import { useMemo } from 'react'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  parseISO,
} from 'date-fns'
import { DayCell } from './DayCell'
import { useUIStore } from '@/stores/uiStore'
import { useChoreStore } from '@/stores/choreStore'
import { getChoresForMonth } from '@/utils/recurrence'
import type { ChoreInstance } from '@/types'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface MonthViewProps {
  onChoreClick: (chore: ChoreInstance) => void
  onToggleComplete: (instanceId: string) => void
  onAddChore: (date: Date) => void
}

export function MonthView({ onChoreClick, onToggleComplete, onAddChore }: MonthViewProps) {
  const currentDate = useUIStore((state) => state.currentDate)
  const choresMap = useChoreStore((state) => state.chores)
  const completions = useChoreStore((state) => state.completions)

  const date = parseISO(currentDate)
  const monthStart = startOfMonth(date)
  const monthEnd = endOfMonth(date)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

  const chores = useMemo(() => Object.values(choresMap), [choresMap])

  const days = useMemo(() => {
    return eachDayOfInterval({ start: calendarStart, end: calendarEnd })
  }, [calendarStart.getTime(), calendarEnd.getTime()])

  const choreInstances = useMemo(() => {
    return getChoresForMonth(chores, date.getFullYear(), date.getMonth(), completions)
  }, [chores, date.getFullYear(), date.getMonth(), completions])

  const choresByDate = useMemo(() => {
    const map: Record<string, ChoreInstance[]> = {}
    choreInstances.forEach((chore) => {
      if (!map[chore.date]) {
        map[chore.date] = []
      }
      map[chore.date].push(chore)
    })
    return map
  }, [choreInstances])

  return (
    <div className="border-l border-t rounded-lg overflow-hidden">
      <div className="grid grid-cols-7 bg-muted/50">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium py-2 border-r border-b"
          >
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          return (
            <DayCell
              key={dateStr}
              date={day}
              currentMonth={monthStart}
              chores={choresByDate[dateStr] ?? []}
              onChoreClick={onChoreClick}
              onToggleComplete={onToggleComplete}
              onAddChore={onAddChore}
            />
          )
        })}
      </div>
    </div>
  )
}
