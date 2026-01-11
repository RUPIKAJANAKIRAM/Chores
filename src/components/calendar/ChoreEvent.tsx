import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getTextColorForBackground } from '@/constants/colors'
import { useTeamStore } from '@/stores/teamStore'
import type { ChoreInstance } from '@/types'

interface ChoreEventProps {
  chore: ChoreInstance
  onClick: () => void
  onToggleComplete: () => void
  compact?: boolean
}

export function ChoreEvent({ chore, onClick, onToggleComplete, compact }: ChoreEventProps) {
  const getMemberById = useTeamStore((state) => state.getMemberById)
  const assignees = chore.assigneeIds
    .map((id) => getMemberById(id))
    .filter((m): m is NonNullable<typeof m> => m !== undefined)

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggleComplete()
  }

  return (
    <div
      className={cn(
        'group flex items-center gap-1 rounded px-1.5 py-0.5 cursor-pointer text-xs transition-opacity',
        chore.isCompleted && 'opacity-60'
      )}
      style={{
        backgroundColor: chore.color,
        color: getTextColorForBackground(chore.color),
      }}
      onClick={onClick}
    >
      <button
        onClick={handleToggle}
        className="flex-shrink-0 h-3.5 w-3.5 rounded border border-current/30 flex items-center justify-center hover:bg-black/10"
      >
        {chore.isCompleted && <Check className="h-2.5 w-2.5" />}
      </button>
      <span className={cn('truncate', chore.isCompleted && 'line-through')}>
        {chore.title}
      </span>
      {!compact && assignees.length > 0 && (
        <div className="flex -space-x-1 ml-auto">
          {assignees.slice(0, 2).map((member) => (
            <div
              key={member.id}
              className="h-4 w-4 rounded-full border border-white/50 text-[8px] flex items-center justify-center"
              style={{
                backgroundColor: member.color,
                color: getTextColorForBackground(member.color),
              }}
              title={member.name}
            >
              {member.name.charAt(0).toUpperCase()}
            </div>
          ))}
          {assignees.length > 2 && (
            <div className="h-4 w-4 rounded-full border border-white/50 bg-gray-500 text-white text-[8px] flex items-center justify-center">
              +{assignees.length - 2}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
