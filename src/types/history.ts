export interface CompletionRecord {
  id: string
  choreInstanceId: string // Reference to ChoreInstance ID
  choreId: string // Reference to parent Chore
  choreTitle: string // Snapshot of title at completion
  date: string // Scheduled date (ISO)
  completedAt: string // Actual completion timestamp
  completedBy?: string // TeamMember ID who completed
}
