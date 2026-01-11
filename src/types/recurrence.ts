export type RecurrenceFrequency = 'none' | 'daily' | 'weekly' | 'monthly'

export interface RecurrencePattern {
  frequency: RecurrenceFrequency
  interval: number // Every N days/weeks/months
  daysOfWeek?: number[] // 0-6 for weekly (0 = Sunday)
  dayOfMonth?: number // 1-31 for monthly
  endDate?: string // Optional end date (ISO string)
}
