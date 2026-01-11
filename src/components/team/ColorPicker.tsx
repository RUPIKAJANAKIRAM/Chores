import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MEMBER_COLORS } from '@/constants/colors'

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="grid grid-cols-8 gap-2">
      {MEMBER_COLORS.map((color) => (
        <button
          key={color.value}
          type="button"
          className={cn(
            'h-8 w-8 rounded-full flex items-center justify-center transition-transform hover:scale-110',
            value === color.value && 'ring-2 ring-offset-2 ring-primary'
          )}
          style={{ backgroundColor: color.value }}
          onClick={() => onChange(color.value)}
          title={color.name}
        >
          {value === color.value && (
            <Check className="h-4 w-4" style={{ color: color.text }} />
          )}
        </button>
      ))}
    </div>
  )
}
