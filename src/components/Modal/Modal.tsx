import { type ReactNode, useEffect } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="duo-modal-overlay" onClick={onClose}>
      <div className="duo-modal" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'var(--duo-gray-100)',
            border: 'none',
            borderRadius: '50%',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--duo-gray-600)',
          }}
        >
          <X size={16} />
        </button>
        {children}
      </div>
    </div>
  )
}

interface ModalHeaderProps {
  emoji?: string
  title: string
  description?: string
  color?: string
}

export function ModalHeader({ emoji, title, description, color = 'var(--duo-green)' }: ModalHeaderProps) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 20 }}>
      {emoji && (
        <div style={{ fontSize: 52, marginBottom: 12, lineHeight: 1 }}>{emoji}</div>
      )}
      <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 900, color }}>{title}</h2>
      {description && (
        <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--duo-gray-600)', lineHeight: 1.5 }}>
          {description}
        </p>
      )}
    </div>
  )
}

export function ModalFooter({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 24 }}>
      {children}
    </div>
  )
}
