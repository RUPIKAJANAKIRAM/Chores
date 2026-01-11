import { useMemo } from 'react'
import {
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  parseISO,
  isToday,
} from 'date-fns'
import { ChoreEvent } from './ChoreEvent'
import { useUIStore } from '@/stores/uiStore'
import { useChoreStore } from '@/stores/choreStore'
import { getChoresForWeek } from '@/utils/recurrence'
import { cn } from '@/lib/utils'
import type { ChoreInstance } from '@/types'

interface WeekViewProps {
  onChoreClick: (chore: ChoreInstance) => void
  onToggleComplete: (instanceId: string) => void
  onAddChore: (date: Date) => void
}

export function WeekView({ onChoreClick, onToggleComplete, onAddChore }: WeekViewProps) {
  const currentDate = useUIStore((state) => state.currentDate)
  const choresMap = useChoreStore((state) => state.chores)
  const completions = useChoreStore((state) => state.completions)

  const date = parseISO(currentDate)
  const weekStart = startOfWeek(date, { weekStartsOn: 0 })
  const weekEnd = endOfWeek(date, { weekStartsOn: 0 })

  const chores = useMemo(() => Object.values(choresMap), [choresMap])

  const days = useMemo(() => {
    return eachDayOfInterval({ start: weekStart, end: weekEnd })
  }, [weekStart.getTime(), weekEnd.getTime()])

  const choreInstances = useMemo(() => {
    return getChoresForWeek(chores, date, completions)
  }, [chores, date.getTime(), completions])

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
    <div className="border rounded-lg overflow-hidden">
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const dayChores = choresByDate[dateStr] ?? []
          const isTodayDate = isToday(day)

          return (
            <div
              key={dateStr}
              className={cn(
                'min-h-[400px] border-r last:border-r-0',
                'hover:bg-accent/30 cursor-pointer'
              )}
              onClick={() => onAddChore(day)}
            >
              <div
                className={cn(
                  'sticky top-0 bg-muted/50 border-b p-2 text-center',
                  isTodayDate && 'bg-primary/10'
                )}
              >
                <div className="text-xs text-muted-foreground">
                  {format(day, 'EEE')}
                </div>
                <div
                  className={cn(
                    'text-lg font-semibold mt-1 w-8 h-8 mx-auto flex items-center justify-center rounded-full',
                    isTodayDate && 'bg-primary text-primary-foreground'
                  )}
                >
                  {format(day, 'd')}
                </div>
              </div>
              <div
                className="p-2 space-y-1"
                onClick={(e) => e.stopPropagation()}
              >
                {dayChores.map((chore) => (
                  <ChoreEvent
                    key={chore.id}
                    chore={chore}
                    onClick={() => onChoreClick(chore)}
                    onToggleComplete={() => onToggleComplete(chore.id)}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
