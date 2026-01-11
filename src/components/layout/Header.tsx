import { Calendar, Users, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  activeTab: 'calendar' | 'team' | 'history'
  onTabChange: (tab: 'calendar' | 'team' | 'history') => void
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold">Office Chores</h1>
            <nav className="flex gap-1">
              <Button
                variant={activeTab === 'calendar' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('calendar')}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Calendar
              </Button>
              <Button
                variant={activeTab === 'team' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('team')}
              >
                <Users className="h-4 w-4 mr-2" />
                Team
              </Button>
              <Button
                variant={activeTab === 'history' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onTabChange('history')}
              >
                <History className="h-4 w-4 mr-2" />
                History
              </Button>
            </nav>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
