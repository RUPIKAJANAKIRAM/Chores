import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { CompletionRecord } from '@/types'

interface HistoryState {
  records: CompletionRecord[]
}

interface HistoryActions {
  addRecord: (record: Omit<CompletionRecord, 'id' | 'completedAt'>) => void
  removeRecord: (choreInstanceId: string) => void
}

export const useHistoryStore = create<HistoryState & HistoryActions>()(
  persist(
    (set) => ({
      records: [],

      addRecord: (recordData) => {
        const id = crypto.randomUUID()
        const now = new Date().toISOString()
        set((state) => ({
          records: [
            ...state.records,
            {
              ...recordData,
              id,
              completedAt: now,
            },
          ],
        }))
      },

      removeRecord: (choreInstanceId) => {
        set((state) => ({
          records: state.records.filter(
            (r) => r.choreInstanceId !== choreInstanceId
          ),
        }))
      },
    }),
    {
      name: 'office-chores-history',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ records: state.records }),
    }
  )
)
