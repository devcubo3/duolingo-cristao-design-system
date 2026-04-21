interface ProgressBarProps {
  value: number
  max?: number
  color?: string
  height?: number
  showLabel?: boolean
}

export function ProgressBar({ value, max = 100, color = 'var(--duo-green)', height = 16, showLabel = false }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div className="duo-progress-track" style={{ flex: 1, height }}>
        <div
          className="duo-progress-fill"
          style={{ width: `${pct}%`, background: `linear-gradient(to right, ${color}cc, ${color})` }}
        />
      </div>
      {showLabel && (
        <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--duo-gray-600)', minWidth: 36, textAlign: 'right' }}>
          {Math.round(pct)}%
        </span>
      )}
    </div>
  )
}
