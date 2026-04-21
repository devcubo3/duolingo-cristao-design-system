import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

type ButtonVariant = 'green' | 'blue' | 'red' | 'yellow' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  children: ReactNode
}

const variantMap: Record<ButtonVariant, string> = {
  green:   'duo-btn-green',
  blue:    'duo-btn-blue',
  red:     'duo-btn-red',
  yellow:  'duo-btn-yellow',
  outline: 'duo-btn-outline',
  ghost:   'duo-btn-ghost',
}

const sizeMap: Record<ButtonSize, string> = {
  sm: 'duo-btn-sm',
  md: '',
  lg: 'duo-btn-lg',
  xl: 'duo-btn-xl',
}

export function Button({
  variant = 'green',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  children,
  className = '',
  disabled,
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`duo-btn ${variantMap[variant]} ${sizeMap[size]} ${className}`}
      style={{ width: fullWidth ? '100%' : undefined, ...style }}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
      ) : (
        icon && iconPosition === 'left' && icon
      )}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </button>
  )
}
