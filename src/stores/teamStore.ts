import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { TeamMember } from '@/types'

interface TeamState {
  members: Record<string, TeamMember>
}

interface TeamActions {
  addMember: (member: Omit<TeamMember, 'id' | 'createdAt'>) => string
  updateMember: (id: string, updates: Partial<Omit<TeamMember, 'id' | 'createdAt'>>) => void
  deleteMember: (id: string) => void
  getMemberById: (id: string) => TeamMember | undefined
}

export const useTeamStore = create<TeamState & TeamActions>()(
  persist(
    (set, get) => ({
      members: {},

      addMember: (memberData) => {
        const id = crypto.randomUUID()
        const now = new Date().toISOString()
        set((state) => ({
          members: {
            ...state.members,
            [id]: {
              ...memberData,
              id,
              createdAt: now,
            },
          },
        }))
        return id
      },

      updateMember: (id, updates) => {
        set((state) => {
          if (!state.members[id]) return state
          return {
            members: {
              ...state.members,
              [id]: {
                ...state.members[id],
                ...updates,
              },
            },
          }
        })
      },

      deleteMember: (id) => {
        set((state) => {
          const { [id]: _, ...rest } = state.members
          return { members: rest }
        })
      },

      getMemberById: (id) => get().members[id],
    }),
    {
      name: 'office-chores-team',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ members: state.members }),
    }
  )
)
