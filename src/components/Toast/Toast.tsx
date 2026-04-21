import { type ReactNode, createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface ToastItem { id: string; type: ToastType; title: string; description?: string }
interface ToastCtx { toast: (opts: Omit<ToastItem, 'id'>) => void }

const Ctx = createContext<ToastCtx | null>(null)

const cfg: Record<ToastType, { icon: ReactNode; bg: string; border: string; color: string }> = {
  success: { icon: <CheckCircle2 size={20} />, bg: '#d7ffb8', border: '#58cc02', color: '#58a700' },
  error:   { icon: <XCircle size={20} />,      bg: '#ffe0e0', border: '#ff4b4b', color: '#ea2b2b' },
  warning: { icon: <AlertTriangle size={20} />, bg: '#fff3cc', border: '#ffc715', color: '#c98000' },
  info:    { icon: <Info size={20} />,          bg: '#ddf4ff', border: '#1cb0f6', color: '#0095d9' },
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const toast = useCallback((opts: Omit<ToastItem, 'id'>) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((p) => [...p, { ...opts, id }])
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 4000)
  }, [])

  const remove = (id: string) => setToasts((p) => p.filter((t) => t.id !== id))

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 200, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {toasts.map((t) => {
          const c = cfg[t.type]
          return (
            <div
              key={t.id}
              className="duo-toast"
              style={{ background: c.bg, borderLeftColor: c.border, color: c.color }}
            >
              <span style={{ flexShrink: 0 }}>{c.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800 }}>{t.title}</div>
                {t.description && <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.8, marginTop: 2 }}>{t.description}</div>}
              </div>
              <button
                onClick={() => remove(t.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: c.color, opacity: 0.7, padding: 0, display: 'flex' }}
              >
                <X size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </Ctx.Provider>
  )
}

export function useToast() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useToast must be inside <ToastProvider>')
  return ctx
}
