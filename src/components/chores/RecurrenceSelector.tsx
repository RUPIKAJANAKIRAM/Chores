import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import type { RecurrencePattern, RecurrenceFrequency } from '@/types'

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
]

interface RecurrenceSelectorProps {
  value: RecurrencePattern
  onChange: (pattern: RecurrencePattern) => void
}

export function RecurrenceSelector({ value, onChange }: RecurrenceSelectorProps) {
  const handleFrequencyChange = (frequency: RecurrenceFrequency) => {
    const newPattern: RecurrencePattern = {
      frequency,
      interval: 1,
    }

    if (frequency === 'weekly') {
      newPattern.daysOfWeek = [new Date().getDay()]
    } else if (frequency === 'monthly') {
      newPattern.dayOfMonth = new Date().getDate()
    }

    onChange(newPattern)
  }

  const handleIntervalChange = (interval: string) => {
    const num = parseInt(interval, 10)
    if (!isNaN(num) && num > 0) {
      onChange({ ...value, interval: num })
    }
  }

  const handleDayToggle = (day: number) => {
    const currentDays = value.daysOfWeek ?? []
    const newDays = currentDays.includes(day)
      ? currentDays.filter((d) => d !== day)
      : [...currentDays, day].sort((a, b) => a - b)

    if (newDays.length > 0) {
      onChange({ ...value, daysOfWeek: newDays })
    }
  }

  const handleDayOfMonthChange = (day: string) => {
    const num = parseInt(day, 10)
    if (!isNaN(num) && num >= 1 && num <= 31) {
      onChange({ ...value, dayOfMonth: num })
    }
  }

  const handleEndDateChange = (endDate: string) => {
    onChange({ ...value, endDate: endDate || undefined })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Repeats</Label>
        <Select value={value.frequency} onValueChange={handleFrequencyChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Does not repeat</SelectItem>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {value.frequency !== 'none' && (
        <>
          <div className="space-y-2">
            <Label>Every</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                value={value.interval}
                onChange={(e) => handleIntervalChange(e.target.value)}
                className="w-20"
              />
              <span className="text-muted-foreground">
                {value.frequency === 'daily' && (value.interval === 1 ? 'day' : 'days')}
                {value.frequency === 'weekly' && (value.interval === 1 ? 'week' : 'weeks')}
                {value.frequency === 'monthly' && (value.interval === 1 ? 'month' : 'months')}
              </span>
            </div>
          </div>

          {value.frequency === 'weekly' && (
            <div className="space-y-2">
              <Label>On days</Label>
              <div className="flex gap-2">
                {DAYS_OF_WEEK.map((day) => (
                  <label
                    key={day.value}
                    className="flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <Checkbox
                      checked={value.daysOfWeek?.includes(day.value) ?? false}
                      onCheckedChange={() => handleDayToggle(day.value)}
                    />
                    <span className="text-xs">{day.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {value.frequency === 'monthly' && (
            <div className="space-y-2">
              <Label>Day of month</Label>
              <Input
                type="number"
                min={1}
                max={31}
                value={value.dayOfMonth ?? 1}
                onChange={(e) => handleDayOfMonthChange(e.target.value)}
                className="w-20"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label>End date (optional)</Label>
            <Input
              type="date"
              value={value.endDate ?? ''}
              onChange={(e) => handleEndDateChange(e.target.value)}
            />
          </div>
        </>
      )}
    </div>
  )
}
