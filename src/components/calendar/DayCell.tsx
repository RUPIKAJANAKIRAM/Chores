import { cn } from '@/lib/utils'
import { ChoreEvent } from './ChoreEvent'
import type { ChoreInstance } from '@/types'
import { format, isToday, isSameMonth } from 'date-fns'

interface DayCellProps {
  date: Date
  currentMonth: Date
  chores: ChoreInstance[]
  onChoreClick: (chore: ChoreInstance) => void
  onToggleComplete: (instanceId: string) => void
  onAddChore: (date: Date) => void
}

export function DayCell({
  date,
  currentMonth,
  chores,
  onChoreClick,
  onToggleComplete,
  onAddChore,
}: DayCellProps) {
  const isCurrentMonth = isSameMonth(date, currentMonth)
  const isTodayDate = isToday(date)
  const maxVisible = 3
  const visibleChores = chores.slice(0, maxVisible)
  const hiddenCount = chores.length - maxVisible

  return (
    <div
      className={cn(
        'min-h-[100px] border-r border-b p-1 transition-colors',
        !isCurrentMonth && 'bg-muted/30',
        'hover:bg-accent/50 cursor-pointer'
      )}
      onClick={() => onAddChore(date)}
    >
      <div className="flex items-center justify-between mb-1">
        <span
          className={cn(
            'text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full',
            !isCurrentMonth && 'text-muted-foreground',
            isTodayDate && 'bg-primary text-primary-foreground'
          )}
        >
          {format(date, 'd')}
        </span>
      </div>
      <div className="space-y-0.5" onClick={(e) => e.stopPropagation()}>
        {visibleChores.map((chore) => (
          <ChoreEvent
            key={chore.id}
            chore={chore}
            onClick={() => onChoreClick(chore)}
            onToggleComplete={() => onToggleComplete(chore.id)}
            compact
          />
        ))}
        {hiddenCount > 0 && (
          <div className="text-xs text-muted-foreground px-1">
            +{hiddenCount} more
          </div>
        )}
      </div>
    </div>
  )
}
