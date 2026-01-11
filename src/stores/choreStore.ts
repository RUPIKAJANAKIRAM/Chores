import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Chore, RecurrencePattern } from '@/types'

interface ChoreState {
  chores: Record<string, Chore>
  completions: Record<string, boolean> // choreInstanceId -> completed
}

interface ChoreActions {
  addChore: (chore: Omit<Chore, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>) => string
  updateChore: (id: string, updates: Partial<Omit<Chore, 'id' | 'createdAt'>>) => void
  deleteChore: (id: string) => void
  toggleCompletion: (instanceId: string) => void
  isCompleted: (instanceId: string) => boolean
  getChoreById: (id: string) => Chore | undefined
}

const defaultRecurrence: RecurrencePattern = {
  frequency: 'none',
  interval: 1,
}

export const useChoreStore = create<ChoreState & ChoreActions>()(
  persist(
    (set, get) => ({
      chores: {},
      completions: {},

      addChore: (choreData) => {
        const id = crypto.randomUUID()
        const now = new Date().toISOString()
        set((state) => ({
          chores: {
            ...state.chores,
            [id]: {
              ...choreData,
              recurrence: choreData.recurrence ?? defaultRecurrence,
              id,
              isActive: true,
              createdAt: now,
              updatedAt: now,
            },
          },
        }))
        return id
      },

      updateChore: (id, updates) => {
        set((state) => {
          if (!state.chores[id]) return state
          return {
            chores: {
              ...state.chores,
              [id]: {
                ...state.chores[id],
                ...updates,
                updatedAt: new Date().toISOString(),
              },
            },
          }
        })
      },

      deleteChore: (id) => {
        set((state) => {
          const { [id]: _, ...rest } = state.chores
          // Also clean up completions for this chore
          const completions = Object.fromEntries(
            Object.entries(state.completions).filter(
              ([key]) => !key.startsWith(`${id}_`)
            )
          )
          return { chores: rest, completions }
        })
      },

      toggleCompletion: (instanceId) => {
        set((state) => ({
          completions: {
            ...state.completions,
            [instanceId]: !state.completions[instanceId],
          },
        }))
      },

      isCompleted: (instanceId) => get().completions[instanceId] ?? false,

      getChoreById: (id) => get().chores[id],
    }),
    {
      name: 'office-chores-data',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        chores: state.chores,
        completions: state.completions,
      }),
    }
  )
)
