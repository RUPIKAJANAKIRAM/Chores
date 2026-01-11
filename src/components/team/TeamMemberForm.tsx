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
import { ColorPicker } from './ColorPicker'
import { MEMBER_COLORS } from '@/constants/colors'
import type { TeamMember } from '@/types'

interface TeamMemberFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  member?: TeamMember
  onSubmit: (data: { name: string; color: string }) => void
}

export function TeamMemberForm({
  open,
  onOpenChange,
  member,
  onSubmit,
}: TeamMemberFormProps) {
  const [name, setName] = useState('')
  const [color, setColor] = useState<string>(MEMBER_COLORS[0].value)

  useEffect(() => {
    if (member) {
      setName(member.name)
      setColor(member.color)
    } else {
      setName('')
      setColor(MEMBER_COLORS[0].value)
    }
  }, [member, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit({ name: name.trim(), color })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {member ? 'Edit Team Member' : 'Add Team Member'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <ColorPicker value={color} onChange={setColor} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              {member ? 'Save Changes' : 'Add Member'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
