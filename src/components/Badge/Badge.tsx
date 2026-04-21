import { type ReactNode, type HTMLAttributes } from 'react'

type BadgeVariant = 'green' | 'blue' | 'yellow' | 'orange' | 'red' | 'purple' | 'gray'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  icon?: ReactNode
  children: ReactNode
}

const colors: Record<BadgeVariant, { bg: string; color: string }> = {
  green:  { bg: '#d7ffb8', color: '#58a700' },
  blue:   { bg: '#ddf4ff', color: '#0095d9' },
  yellow: { bg: '#fff3cc', color: '#c98000' },
  orange: { bg: '#fff0d9', color: '#cc6600' },
  red:    { bg: '#ffe0e0', color: '#ea2b2b' },
  purple: { bg: '#ecdeff', color: '#7b36a8' },
  gray:   { bg: '#f0f0f0', color: '#6f6f6f' },
}

export function Badge({ variant = 'green', icon, children, className = '', style, ...props }: BadgeProps) {
  const c = colors[variant]
  return (
    <span
      className={`duo-badge ${className}`}
      style={{ background: c.bg, color: c.color, ...style }}
      {...props}
    >
      {icon}
      {children}
    </span>
  )
}
