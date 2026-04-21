import type { ReactNode } from 'react'

interface ChipProps {
  emoji?: string
  icon?: ReactNode
  label: string | number
  color?: string
  bg?: string
  border?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { padding: '4px 10px', fontSize: 13 },
  md: { padding: '6px 14px', fontSize: 15 },
  lg: { padding: '10px 20px', fontSize: 18 },
}

export function Chip({
  emoji,
  icon,
  label,
  color = 'var(--duo-dark)',
  bg = 'white',
  border = 'var(--duo-border)',
  size = 'md',
}: ChipProps) {
  const s = sizes[size]
  return (
    <div
      className="duo-chip"
      style={{
        ...s,
        color,
        background: bg,
        borderColor: border,
        boxShadow: `0 3px 0 0 ${border}`,
      }}
    >
      {emoji && <span style={{ fontSize: s.fontSize + 2 }}>{emoji}</span>}
      {icon && icon}
      <span style={{ fontWeight: 800 }}>{label}</span>
    </div>
  )
}

/* ─── Streak chip ─── */
export function StreakChip({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <Chip
      emoji="🔥"
      label={value}
      color="#ff9600"
      bg="#fff3e0"
      border="#ffcc80"
      size={size}
    />
  )
}

/* ─── XP chip ─── */
export function XpChip({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <Chip
      emoji="⚡"
      label={`${value} XP`}
      color="#c98000"
      bg="#fff3cc"
      border="#ffe082"
      size={size}
    />
  )
}

/* ─── Hearts chip ─── */
export function HeartsChip({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <Chip
      emoji="❤️"
      label={value}
      color="#ea2b2b"
      bg="#ffe0e0"
      border="#ffb3b3"
      size={size}
    />
  )
}

/* ─── Gems chip ─── */
export function GemsChip({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <Chip
      emoji="💎"
      label={value}
      color="#0095d9"
      bg="#ddf4ff"
      border="#81d4fa"
      size={size}
    />
  )
}
