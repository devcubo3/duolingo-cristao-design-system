import type { CSSProperties } from 'react'

interface AvatarProps {
  src?: string
  alt?: string
  size?: number
  fallback?: string
  className?: string
  style?: CSSProperties
  streak?: number
}

export function Avatar({ src, alt = '', size = 48, fallback, className = '', style, streak }: AvatarProps) {
  const initials = fallback
    ? fallback.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
      {src ? (
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          className={`duo-avatar ${className}`}
          style={{ width: size, height: size, ...style }}
        />
      ) : (
        <div
          className={className}
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #58cc02 0%, #1cb0f6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 900,
            fontSize: size * 0.36,
            border: '3px solid var(--duo-border)',
            flexShrink: 0,
            ...style,
          }}
        >
          {initials}
        </div>
      )}
      {streak !== undefined && (
        <div style={{
          position: 'absolute',
          bottom: -4,
          right: -4,
          background: '#ff9600',
          border: '2px solid white',
          borderRadius: 999,
          padding: '1px 5px',
          fontSize: 11,
          fontWeight: 900,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}>
          🔥{streak}
        </div>
      )}
    </div>
  )
}
