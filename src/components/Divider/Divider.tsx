interface DividerProps {
  label?: string
}

export function Divider({ label }: DividerProps) {
  if (label) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: 1, height: 2, background: 'var(--duo-border)', borderRadius: 2 }} />
        <span style={{ fontSize: 13, color: 'var(--duo-gray-400)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>
          {label}
        </span>
        <div style={{ flex: 1, height: 2, background: 'var(--duo-border)', borderRadius: 2 }} />
      </div>
    )
  }
  return <div style={{ height: 2, background: 'var(--duo-border)', borderRadius: 2, width: '100%' }} />
}
