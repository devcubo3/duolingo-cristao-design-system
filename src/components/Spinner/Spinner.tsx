import { Loader2 } from 'lucide-react'

interface SpinnerProps {
  size?: number
  color?: string
}

export function Spinner({ size = 24, color = 'var(--duo-green)' }: SpinnerProps) {
  return (
    <Loader2
      size={size}
      color={color}
      style={{ animation: 'spin 1s linear infinite' }}
    />
  )
}
