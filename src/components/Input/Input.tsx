import { type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { AlertCircle } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helper?: string
  error?: string
  success?: boolean
  icon?: ReactNode
}

export function Input({ label, helper, error, success, icon, className = '', ...props }: InputProps) {
  const stateClass = error ? 'duo-input-error' : success ? 'duo-input-success' : ''
  return (
    <div className="duo-input-wrap">
      {label && <label className="duo-label">{label}</label>}
      <div className="duo-input-wrapper">
        {icon && <span className="duo-input-icon">{icon}</span>}
        <input
          className={`duo-input ${icon ? 'duo-input-with-icon' : ''} ${stateClass} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <span className="duo-error-msg">
          <AlertCircle size={13} />
          {error}
        </span>
      )}
      {helper && !error && <span className="duo-helper">{helper}</span>}
    </div>
  )
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  helper?: string
  error?: string
  options: { value: string; label: string }[]
}

export function Select({ label, helper, error, options, className = '', ...props }: SelectProps) {
  return (
    <div className="duo-input-wrap">
      {label && <label className="duo-label">{label}</label>}
      <select className={`duo-input duo-select ${error ? 'duo-input-error' : ''} ${className}`} {...props}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <span className="duo-error-msg"><AlertCircle size={13} />{error}</span>}
      {helper && !error && <span className="duo-helper">{helper}</span>}
    </div>
  )
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helper?: string
  error?: string
}

export function Textarea({ label, helper, error, className = '', ...props }: TextareaProps) {
  return (
    <div className="duo-input-wrap">
      {label && <label className="duo-label">{label}</label>}
      <textarea
        className={`duo-input ${error ? 'duo-input-error' : ''} ${className}`}
        style={{ resize: 'vertical', minHeight: 100, borderRadius: 16 }}
        {...props}
      />
      {error && <span className="duo-error-msg"><AlertCircle size={13} />{error}</span>}
      {helper && !error && <span className="duo-helper">{helper}</span>}
    </div>
  )
}

/* ─── Word Bank tile (resposta arrastável) ─── */
interface WordTileProps {
  children: ReactNode
  selected?: boolean
  disabled?: boolean
  onClick?: () => void
}

export function WordTile({ children, selected, disabled, onClick }: WordTileProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '8px 14px',
        border: `2px solid ${selected ? 'var(--duo-blue)' : 'var(--duo-border)'}`,
        borderBottom: `4px solid ${selected ? 'var(--duo-blue-dark)' : 'var(--duo-gray-200)'}`,
        borderRadius: 12,
        background: selected ? 'var(--duo-blue-light)' : 'white',
        fontFamily: 'Nunito, sans-serif',
        fontWeight: 700,
        fontSize: 15,
        color: 'var(--duo-dark)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.1s',
        userSelect: 'none',
      }}
    >
      {children}
    </button>
  )
}
