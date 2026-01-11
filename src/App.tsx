import { AppLayout } from '@/components/layout/AppLayout'
import { useTheme } from '@/hooks/useTheme'

function App() {
  // Initialize theme on mount
  useTheme()

  return <AppLayout />
}

export default App
