import { useMemo } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Checkbox } from '@/components/ui/checkbox'
import { useTeamStore } from '@/stores/teamStore'
import { getTextColorForBackground } from '@/constants/colors'
import { Badge } from '@/components/ui/badge'

interface TeamMemberPickerProps {
  value: string[]
  onChange: (ids: string[]) => void
}

export function TeamMemberPicker({ value, onChange }: TeamMemberPickerProps) {
  const membersMap = useTeamStore((state) => state.members)
  const getMemberById = useTeamStore((state) => state.getMemberById)

  const members = useMemo(
    () => Object.values(membersMap).sort((a, b) => a.name.localeCompare(b.name)),
    [membersMap]
  )

  const toggleMember = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id))
    } else {
      onChange([...value, id])
    }
  }

  const selectedMembers = value
    .map((id) => getMemberById(id))
    .filter((m): m is NonNullable<typeof m> => m !== undefined)

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-start text-left font-normal',
            !value.length && 'text-muted-foreground'
          )}
        >
          {selectedMembers.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {selectedMembers.map((member) => (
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
          ) : (
            'Select assignees...'
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-2" align="start">
        {members.length === 0 ? (
          <p className="text-sm text-muted-foreground p-2">
            No team members yet. Add members in the Team tab.
          </p>
        ) : (
          <div className="space-y-1">
            {members.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => toggleMember(member.id)}
                className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-accent transition-colors"
              >
                <Checkbox checked={value.includes(member.id)} />
                <div
                  className="h-6 w-6 rounded-full flex items-center justify-center text-xs font-medium"
                  style={{
                    backgroundColor: member.color,
                    color: getTextColorForBackground(member.color),
                  }}
                >
                  {member.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm">{member.name}</span>
              </button>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
