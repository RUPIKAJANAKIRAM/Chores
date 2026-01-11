import { useState, useMemo } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TeamMemberForm } from '@/components/team/TeamMemberForm'
import { useTeamStore } from '@/stores/teamStore'
import { getTextColorForBackground } from '@/constants/colors'
import type { TeamMember } from '@/types'

export function TeamPage() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | undefined>()

  const membersMap = useTeamStore((state) => state.members)
  const addMember = useTeamStore((state) => state.addMember)
  const updateMember = useTeamStore((state) => state.updateMember)
  const deleteMember = useTeamStore((state) => state.deleteMember)

  const members = useMemo(
    () => Object.values(membersMap).sort((a, b) => a.name.localeCompare(b.name)),
    [membersMap]
  )

  const handleAdd = () => {
    setEditingMember(undefined)
    setIsFormOpen(true)
  }

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member)
    setIsFormOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this team member?')) {
      deleteMember(id)
    }
  }

  const handleSubmit = (data: { name: string; color: string }) => {
    if (editingMember) {
      updateMember(editingMember.id, data)
    } else {
      addMember(data)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Team Members</h2>
          <p className="text-muted-foreground">
            Manage your team members and their colors
          </p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Add Member
        </Button>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-12 border rounded-lg bg-muted/50">
          <p className="text-muted-foreground">No team members yet.</p>
          <p className="text-muted-foreground text-sm mt-1">
            Click "Add Member" to get started.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium"
                  style={{
                    backgroundColor: member.color,
                    color: getTextColorForBackground(member.color),
                  }}
                >
                  {member.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium">{member.name}</span>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEdit(member)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(member.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <TeamMemberForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        member={editingMember}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
