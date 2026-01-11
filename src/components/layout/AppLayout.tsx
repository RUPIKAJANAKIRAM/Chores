import { useState } from 'react'
import { Header } from './Header'
import { CalendarPage } from '@/pages/CalendarPage'
import { TeamPage } from '@/pages/TeamPage'
import { HistoryPage } from '@/pages/HistoryPage'

type Tab = 'calendar' | 'team' | 'history'

export function AppLayout() {
  const [activeTab, setActiveTab] = useState<Tab>('calendar')

  return (
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-4 py-6">
        {activeTab === 'calendar' && <CalendarPage />}
        {activeTab === 'team' && <TeamPage />}
        {activeTab === 'history' && <HistoryPage />}
      </main>
    </div>
  )
}
