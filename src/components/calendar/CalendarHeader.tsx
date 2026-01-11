import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUIStore } from '@/stores/uiStore'
import { format, addMonths, subMonths, addWeeks, subWeeks, parseISO } from 'date-fns'

interface CalendarHeaderProps {
  onAddChore: () => void
}

export function CalendarHeader({ onAddChore }: CalendarHeaderProps) {
  const currentDate = useUIStore((state) => state.currentDate)
  const calendarView = useUIStore((state) => state.calendarView)
  const setCurrentDate = useUIStore((state) => state.setCurrentDate)
  const setCalendarView = useUIStore((state) => state.setCalendarView)
  const goToToday = useUIStore((state) => state.goToToday)

  const date = parseISO(currentDate)

  const handlePrev = () => {
    const newDate = calendarView === 'month'
      ? subMonths(date, 1)
      : subWeeks(date, 1)
    setCurrentDate(format(newDate, 'yyyy-MM-dd'))
  }

  const handleNext = () => {
    const newDate = calendarView === 'month'
      ? addMonths(date, 1)
      : addWeeks(date, 1)
    setCurrentDate(format(newDate, 'yyyy-MM-dd'))
  }

  const displayTitle = calendarView === 'month'
    ? format(date, 'MMMM yyyy')
    : `Week of ${format(date, 'MMM d, yyyy')}`

  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" onClick={handlePrev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={handleNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="outline" size="sm" onClick={goToToday}>
          Today
        </Button>
        <h2 className="text-xl font-semibold">{displayTitle}</h2>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex border rounded-md overflow-hidden">
          <Button
            variant={calendarView === 'month' ? 'secondary' : 'ghost'}
            size="sm"
            className="rounded-none"
            onClick={() => setCalendarView('month')}
          >
            Month
          </Button>
          <Button
            variant={calendarView === 'week' ? 'secondary' : 'ghost'}
            size="sm"
            className="rounded-none"
            onClick={() => setCalendarView('week')}
          >
            Week
          </Button>
        </div>
        <Button onClick={onAddChore}>
          <Calendar className="h-4 w-4 mr-2" />
          Add Chore
        </Button>
      </div>
    </div>
  )
}
