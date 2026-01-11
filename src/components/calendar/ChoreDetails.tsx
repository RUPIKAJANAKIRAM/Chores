import { format, parseISO } from 'date-fns'
import { X, Pencil, Trash2, Calendar, Users, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { useTeamStore } from '@/stores/teamStore'
import { useChoreStore } from '@/stores/choreStore'
import { getTextColorForBackground } from '@/constants/colors'
import type { ChoreInstance } from '@/types'

interface ChoreDetailsProps {
  chore: ChoreInstance | null
  onClose: () => void
  onEdit: (choreId: string) => void
  onDelete: (choreId: string) => void
  onToggleComplete: (instanceId: string) => void
}

export function ChoreDetails({
  chore,
  onClose,
  onEdit,
  onDelete,
  onToggleComplete,
}: ChoreDetailsProps) {
  const getMemberById = useTeamStore((state) => state.getMemberById)
  const getChoreById = useChoreStore((state) => state.getChoreById)

  if (!chore) return null

  const fullChore = getChoreById(chore.choreId)
  const assignees = chore.assigneeIds
    .map((id) => getMemberById(id))
    .filter((m): m is NonNullable<typeof m> => m !== undefined)

  const recurrenceText = () => {
    if (!fullChore) return ''
    const { frequency, interval, daysOfWeek, dayOfMonth } = fullChore.recurrence
    if (frequency === 'none') return 'Does not repeat'
    if (frequency === 'daily') {
      return interval === 1 ? 'Daily' : `Every ${interval} days`
    }
    if (frequency === 'weekly') {
      const days = daysOfWeek?.map((d) =>
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]
      ).join(', ')
      return interval === 1
        ? `Weekly on ${days}`
        : `Every ${interval} weeks on ${days}`
    }
    if (frequency === 'monthly') {
      return interval === 1
        ? `Monthly on day ${dayOfMonth}`
        : `Every ${interval} months on day ${dayOfMonth}`
    }
    return ''
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-background rounded-lg shadow-lg w-full max-w-md p-6 z-10">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Checkbox
              checked={chore.isCompleted}
              onCheckedChange={() => onToggleComplete(chore.id)}
              className="mt-1"
            />
            <div className="flex-1">
              <h3 className={`text-xl font-semibold ${chore.isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                {chore.title}
              </h3>
              {chore.description && (
                <p className="text-muted-foreground mt-1">{chore.description}</p>
              )}
            </div>
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: chore.color }}
            />
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{format(parseISO(chore.date), 'EEEE, MMMM d, yyyy')}</span>
            </div>

            {fullChore && fullChore.recurrence.frequency !== 'none' && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <RotateCcw className="h-4 w-4" />
                <span>{recurrenceText()}</span>
              </div>
            )}

            {assignees.length > 0 && (
              <div className="flex items-start gap-2">
                <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div className="flex flex-wrap gap-1">
                  {assignees.map((member) => (
                    <Badge
                      key={member.id}
                      style={{
                        backgroundColor: member.color,
                        color: getTextColorForBackground(member.color),
                      }}
                    >
                      {member.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4 border-t">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(chore.choreId)}
            >
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-destructive hover:text-destructive"
              onClick={() => onDelete(chore.choreId)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
