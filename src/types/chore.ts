import type { RecurrencePattern } from './recurrence'

export interface Chore {
  id: string
  title: string
  description?: string
  assigneeIds: string[] // Array of TeamMember IDs
  color: string // Hex color
  startDate: string // First occurrence (ISO date YYYY-MM-DD)
  recurrence: RecurrencePattern
  isActive: boolean
  createdAt: string // ISO timestamp
  updatedAt: string // ISO timestamp
}

// Expanded chore instance for calendar display
export interface ChoreInstance {
  id: string // Generated: `${choreId}_${date}`
  choreId: string // Reference to parent Chore
  date: string // ISO date (YYYY-MM-DD)
  title: string
  description?: string
  assigneeIds: string[]
  color: string
  isCompleted: boolean
}
