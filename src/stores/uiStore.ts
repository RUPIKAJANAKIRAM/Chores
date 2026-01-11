import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { CalendarView, Theme } from '@/types'
import { format } from 'date-fns'

interface UIState {
  theme: Theme
  calendarView: CalendarView
  currentDate: string // ISO date YYYY-MM-DD
  selectedChoreId: string | null
}

interface UIActions {
  setTheme: (theme: Theme) => void
  setCalendarView: (view: CalendarView) => void
  setCurrentDate: (date: string) => void
  setSelectedChoreId: (id: string | null) => void
  goToToday: () => void
}

export const useUIStore = create<UIState & UIActions>()(
  persist(
    (set) => ({
      theme: 'system',
      calendarView: 'month',
      currentDate: format(new Date(), 'yyyy-MM-dd'),
      selectedChoreId: null,

      setTheme: (theme) => set({ theme }),
      setCalendarView: (calendarView) => set({ calendarView }),
      setCurrentDate: (currentDate) => set({ currentDate }),
      setSelectedChoreId: (selectedChoreId) => set({ selectedChoreId }),
      goToToday: () => set({ currentDate: format(new Date(), 'yyyy-MM-dd') }),
    }),
    {
      name: 'office-chores-ui',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        calendarView: state.calendarView,
      }),
    }
  )
)
