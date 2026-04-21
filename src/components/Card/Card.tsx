import { type HTMLAttributes, type ReactNode } from 'react'

type CardVariant = 'default' | 'selected' | 'correct' | 'wrong'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  children: ReactNode
  padding?: number | string
  hoverable?: boolean
}

const variantClass: Record<CardVariant, string> = {
  default:  '',
  selected: 'duo-card-selected',
  correct:  'duo-card-correct',
  wrong:    'duo-card-wrong',
}

export function Card({
  variant = 'default',
  children,
  padding = 20,
  hoverable = false,
  className = '',
  style,
  ...props
}: CardProps) {
  return (
    <div
      className={`duo-card ${variantClass[variant]} ${hoverable ? '' : ''} ${className}`}
      style={{ padding, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}

/* ─── Lesson choice card ─── */
interface ChoiceCardProps {
  children: ReactNode
  selected?: boolean
  correct?: boolean
  wrong?: boolean
  onClick?: () => void
  image?: string
}

export function ChoiceCard({ children, selected, correct, wrong, onClick, image }: ChoiceCardProps) {
  const variant = correct ? 'correct' : wrong ? 'wrong' : selected ? 'selected' : 'default'
  return (
    <div
      className={`duo-card ${variantClass[variant]}`}
      onClick={onClick}
      style={{
        padding: '16px 20px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        userSelect: 'none',
      }}
    >
      {image && (
        <img src={image} alt="" style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 8 }} />
      )}
      <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--duo-dark)' }}>{children}</span>
    </div>
  )
}
