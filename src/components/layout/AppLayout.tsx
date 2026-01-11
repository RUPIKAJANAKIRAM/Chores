import { useState } from 'react'
import { Header } from './Header'
import { CalendarView } from '@/components/calendar/CalendarView'
import { TeamMemberList } from '@/components/team/TeamMemberList'
import { CompletionHistory } from '@/components/history/CompletionHistory'

type Tab = 'calendar' | 'team' | 'history'

export function AppLayout() {
  const [activeTab, setActiveTab] = useState<Tab>('calendar')

  return (
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-4 py-6">
        {activeTab === 'calendar' && <CalendarView />}
        {activeTab === 'team' && <TeamMemberList />}
        {activeTab === 'history' && <CompletionHistory />}
      </main>
    </div>
  )
}
