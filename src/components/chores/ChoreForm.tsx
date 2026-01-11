import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { ColorPicker } from '@/components/team/ColorPicker'
import { RecurrenceSelector } from './RecurrenceSelector'
import { TeamMemberPicker } from './TeamMemberPicker'
import { MEMBER_COLORS } from '@/constants/colors'
import type { Chore, RecurrencePattern } from '@/types'
import { format } from 'date-fns'

interface ChoreFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  chore?: Chore
  initialDate?: string
  onSubmit: (data: {
    title: string
    description?: string
    assigneeIds: string[]
    color: string
    startDate: string
    recurrence: RecurrencePattern
  }) => void
}

const defaultRecurrence: RecurrencePattern = {
  frequency: 'none',
  interval: 1,
}

export function ChoreForm({
  open,
  onOpenChange,
  chore,
  initialDate,
  onSubmit,
}: ChoreFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [assigneeIds, setAssigneeIds] = useState<string[]>([])
  const [color, setColor] = useState<string>(MEMBER_COLORS[0].value)
  const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [recurrence, setRecurrence] = useState<RecurrencePattern>(defaultRecurrence)

  useEffect(() => {
    if (chore) {
      setTitle(chore.title)
      setDescription(chore.description ?? '')
      setAssigneeIds(chore.assigneeIds)
      setColor(chore.color)
      setStartDate(chore.startDate)
      setRecurrence(chore.recurrence)
    } else {
      setTitle('')
      setDescription('')
      setAssigneeIds([])
      setColor(MEMBER_COLORS[0].value)
      setStartDate(initialDate ?? format(new Date(), 'yyyy-MM-dd'))
      setRecurrence(defaultRecurrence)
    }
  }, [chore, initialDate, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      assigneeIds,
      color,
      startDate,
      recurrence,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{chore ? 'Edit Chore' : 'Add Chore'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter chore title"
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description"
              />
            </div>

            <div className="space-y-2">
              <Label>Assignees</Label>
              <TeamMemberPicker value={assigneeIds} onChange={setAssigneeIds} />
            </div>

            <div className="space-y-2">
              <Label>Color</Label>
              <ColorPicker value={color} onChange={setColor} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <RecurrenceSelector value={recurrence} onChange={setRecurrence} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!title.trim()}>
              {chore ? 'Save Changes' : 'Add Chore'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
