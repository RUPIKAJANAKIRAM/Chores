import { useMemo } from 'react'
import { format, parseISO } from 'date-fns'
import { Check, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useHistoryStore } from '@/stores/historyStore'
import { useTeamStore } from '@/stores/teamStore'
import { useChoreStore } from '@/stores/choreStore'
import { getTextColorForBackground } from '@/constants/colors'

export function CompletionHistory() {
  const recordsRaw = useHistoryStore((state) => state.records)
  const removeRecord = useHistoryStore((state) => state.removeRecord)
  const getMemberById = useTeamStore((state) => state.getMemberById)
  const toggleCompletion = useChoreStore((state) => state.toggleCompletion)

  const records = useMemo(
    () => [...recordsRaw].sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    ),
    [recordsRaw]
  )

  const handleUndo = (choreInstanceId: string) => {
    toggleCompletion(choreInstanceId)
    removeRecord(choreInstanceId)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Completion History</h2>
        <p className="text-muted-foreground">
          View all completed chores
        </p>
      </div>

      {records.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/50">
          <p className="text-muted-foreground">No completed chores yet.</p>
          <p className="text-muted-foreground text-sm mt-1">
            Complete chores in the Calendar view to see them here.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {records.map((record) => {
            const completedByMember = record.completedBy
              ? getMemberById(record.completedBy)
              : null

            return (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                    <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <div className="font-medium">{record.choreTitle}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <span>
                        {format(parseISO(record.date), 'MMM d, yyyy')}
                      </span>
                      <span>-</span>
                      <span>
                        Completed {format(parseISO(record.completedAt), 'MMM d, h:mm a')}
                      </span>
                      {completedByMember && (
                        <>
                          <span>by</span>
                          <Badge
                            style={{
                              backgroundColor: completedByMember.color,
                              color: getTextColorForBackground(completedByMember.color),
                            }}
                            className="text-xs"
                          >
                            {completedByMember.name}
                          </Badge>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleUndo(record.choreInstanceId)}
                  title="Mark as incomplete"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
