import { RRule, Frequency } from 'rrule'
import { parseISO, format, isWithinInterval, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from 'date-fns'
import type { Chore, ChoreInstance, RecurrencePattern } from '@/types'

const frequencyMap: Record<string, Frequency> = {
  daily: RRule.DAILY,
  weekly: RRule.WEEKLY,
  monthly: RRule.MONTHLY,
}

export function createRRule(
  startDate: Date,
  pattern: RecurrencePattern
): RRule | null {
  if (pattern.frequency === 'none') {
    return null
  }

  const options: Partial<ConstructorParameters<typeof RRule>[0]> = {
    freq: frequencyMap[pattern.frequency],
    interval: pattern.interval || 1,
    dtstart: startDate,
  }

  // Weekly: specific days
  if (pattern.frequency === 'weekly' && pattern.daysOfWeek?.length) {
    options.byweekday = pattern.daysOfWeek
  }

  // Monthly: specific day of month
  if (pattern.frequency === 'monthly' && pattern.dayOfMonth) {
    options.bymonthday = pattern.dayOfMonth
  }

  // End date
  if (pattern.endDate) {
    options.until = parseISO(pattern.endDate)
  }

  return new RRule(options)
}

export function expandChoresForDateRange(
  chores: Chore[],
  rangeStart: Date,
  rangeEnd: Date,
  completions: Record<string, boolean>
): ChoreInstance[] {
  const instances: ChoreInstance[] = []

  for (const chore of chores) {
    if (!chore.isActive) continue

    const startDate = parseISO(chore.startDate)
    const pattern = chore.recurrence

    if (pattern.frequency === 'none') {
      // Non-recurring: check if start date is in range
      if (isWithinInterval(startDate, { start: rangeStart, end: rangeEnd })) {
        const instanceId = `${chore.id}_${chore.startDate}`
        instances.push({
          id: instanceId,
          choreId: chore.id,
          date: chore.startDate,
          title: chore.title,
          description: chore.description,
          assigneeIds: chore.assigneeIds,
          color: chore.color,
          isCompleted: !!completions[instanceId],
        })
      }
    } else {
      // Recurring: use rrule to expand
      const rule = createRRule(startDate, pattern)
      if (rule) {
        const occurrences = rule.between(rangeStart, rangeEnd, true)

        for (const occurrence of occurrences) {
          const dateStr = format(occurrence, 'yyyy-MM-dd')
          const instanceId = `${chore.id}_${dateStr}`

          instances.push({
            id: instanceId,
            choreId: chore.id,
            date: dateStr,
            title: chore.title,
            description: chore.description,
            assigneeIds: chore.assigneeIds,
            color: chore.color,
            isCompleted: !!completions[instanceId],
          })
        }
      }
    }
  }

  return instances
}

export function getChoresForMonth(
  chores: Chore[],
  year: number,
  month: number, // 0-indexed
  completions: Record<string, boolean>
): ChoreInstance[] {
  const rangeStart = startOfMonth(new Date(year, month))
  const rangeEnd = endOfMonth(new Date(year, month))
  return expandChoresForDateRange(chores, rangeStart, rangeEnd, completions)
}

export function getChoresForWeek(
  chores: Chore[],
  date: Date,
  completions: Record<string, boolean>
): ChoreInstance[] {
  const rangeStart = startOfWeek(date, { weekStartsOn: 0 })
  const rangeEnd = endOfWeek(date, { weekStartsOn: 0 })
  return expandChoresForDateRange(chores, rangeStart, rangeEnd, completions)
}
