import { useState } from 'react'
import { format } from 'date-fns'
import { CalendarHeader } from '@/components/calendar/CalendarHeader'
import { MonthView } from '@/components/calendar/MonthView'
import { WeekView } from '@/components/calendar/WeekView'
import { ChoreForm } from '@/components/chores/ChoreForm'
import { ChoreDetails } from '@/components/calendar/ChoreDetails'
import { useUIStore } from '@/stores/uiStore'
import { useChoreStore } from '@/stores/choreStore'
import { useHistoryStore } from '@/stores/historyStore'
import type { ChoreInstance, RecurrencePattern } from '@/types'

export function CalendarPage() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedChore, setSelectedChore] = useState<ChoreInstance | null>(null)
  const [editingChore, setEditingChore] = useState<string | null>(null)
  const [initialDate, setInitialDate] = useState<string>()

  const calendarView = useUIStore((state) => state.calendarView)
  const addChore = useChoreStore((state) => state.addChore)
  const updateChore = useChoreStore((state) => state.updateChore)
  const deleteChore = useChoreStore((state) => state.deleteChore)
  const toggleCompletion = useChoreStore((state) => state.toggleCompletion)
  const isCompleted = useChoreStore((state) => state.isCompleted)
  const getChoreById = useChoreStore((state) => state.getChoreById)
  const addHistoryRecord = useHistoryStore((state) => state.addRecord)
  const removeHistoryRecord = useHistoryStore((state) => state.removeRecord)

  const handleAddChore = (date?: Date) => {
    setEditingChore(null)
    setInitialDate(date ? format(date, 'yyyy-MM-dd') : undefined)
    setIsFormOpen(true)
  }

  const handleChoreClick = (chore: ChoreInstance) => {
    setSelectedChore(chore)
  }

  const handleEditChore = (choreId: string) => {
    setSelectedChore(null)
    setEditingChore(choreId)
    setIsFormOpen(true)
  }

  const handleDeleteChore = (choreId: string) => {
    if (confirm('Are you sure you want to delete this chore?')) {
      deleteChore(choreId)
      setSelectedChore(null)
    }
  }

  const handleToggleComplete = (instanceId: string) => {
    const wasCompleted = isCompleted(instanceId)
    toggleCompletion(instanceId)

    // Get chore info for history
    const [choreId, dateStr] = instanceId.split('_')
    const chore = getChoreById(choreId)

    if (!wasCompleted && chore) {
      // Add to history
      addHistoryRecord({
        choreInstanceId: instanceId,
        choreId: chore.id,
        choreTitle: chore.title,
        date: dateStr,
      })
    } else {
      // Remove from history
      removeHistoryRecord(instanceId)
    }

    // Update selected chore state if open
    if (selectedChore && selectedChore.id === instanceId) {
      setSelectedChore({ ...selectedChore, isCompleted: !wasCompleted })
    }
  }

  const handleFormSubmit = (data: {
    title: string
    description?: string
    assigneeIds: string[]
    color: string
    startDate: string
    recurrence: RecurrencePattern
  }) => {
    if (editingChore) {
      updateChore(editingChore, data)
    } else {
      addChore(data)
    }
  }

  const editingChoreData = editingChore ? getChoreById(editingChore) : undefined

  return (
    <div>
      <CalendarHeader onAddChore={() => handleAddChore()} />

      {calendarView === 'month' ? (
        <MonthView
          onChoreClick={handleChoreClick}
          onToggleComplete={handleToggleComplete}
          onAddChore={handleAddChore}
        />
      ) : (
        <WeekView
          onChoreClick={handleChoreClick}
          onToggleComplete={handleToggleComplete}
          onAddChore={handleAddChore}
        />
      )}

      <ChoreForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        chore={editingChoreData}
        initialDate={initialDate}
        onSubmit={handleFormSubmit}
      />

      <ChoreDetails
        chore={selectedChore}
        onClose={() => setSelectedChore(null)}
        onEdit={handleEditChore}
        onDelete={handleDeleteChore}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  )
}
