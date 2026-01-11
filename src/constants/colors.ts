export const MEMBER_COLORS = [
  { name: 'Red', value: '#EF4444', text: '#FFFFFF' },
  { name: 'Orange', value: '#F97316', text: '#FFFFFF' },
  { name: 'Amber', value: '#F59E0B', text: '#000000' },
  { name: 'Yellow', value: '#EAB308', text: '#000000' },
  { name: 'Lime', value: '#84CC16', text: '#000000' },
  { name: 'Green', value: '#22C55E', text: '#FFFFFF' },
  { name: 'Emerald', value: '#10B981', text: '#FFFFFF' },
  { name: 'Teal', value: '#14B8A6', text: '#FFFFFF' },
  { name: 'Cyan', value: '#06B6D4', text: '#000000' },
  { name: 'Sky', value: '#0EA5E9', text: '#FFFFFF' },
  { name: 'Blue', value: '#3B82F6', text: '#FFFFFF' },
  { name: 'Indigo', value: '#6366F1', text: '#FFFFFF' },
  { name: 'Violet', value: '#8B5CF6', text: '#FFFFFF' },
  { name: 'Purple', value: '#A855F7', text: '#FFFFFF' },
  { name: 'Fuchsia', value: '#D946EF', text: '#FFFFFF' },
  { name: 'Pink', value: '#EC4899', text: '#FFFFFF' },
] as const

export type MemberColor = (typeof MEMBER_COLORS)[number]

export function getTextColorForBackground(bgColor: string): string {
  const color = MEMBER_COLORS.find(c => c.value === bgColor)
  return color?.text ?? '#FFFFFF'
}
