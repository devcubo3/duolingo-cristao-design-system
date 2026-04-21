import { type HTMLAttributes, type ReactNode } from 'react'

interface TextProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
}

export function Display({ children, style, className = '', ...props }: TextProps) {
  return <h1 className={className} style={{ fontSize: 48, fontWeight: 900, color: 'var(--duo-dark)', margin: 0, lineHeight: 1.1, ...style }} {...props}>{children}</h1>
}
export function H1({ children, style, className = '', ...props }: TextProps) {
  return <h1 className={className} style={{ fontSize: 36, fontWeight: 900, color: 'var(--duo-dark)', margin: 0, lineHeight: 1.2, ...style }} {...props}>{children}</h1>
}
export function H2({ children, style, className = '', ...props }: TextProps) {
  return <h2 className={className} style={{ fontSize: 28, fontWeight: 900, color: 'var(--duo-dark)', margin: 0, lineHeight: 1.25, ...style }} {...props}>{children}</h2>
}
export function H3({ children, style, className = '', ...props }: TextProps) {
  return <h3 className={className} style={{ fontSize: 22, fontWeight: 800, color: 'var(--duo-dark)', margin: 0, lineHeight: 1.3, ...style }} {...props}>{children}</h3>
}
export function H4({ children, style, className = '', ...props }: TextProps) {
  return <h4 className={className} style={{ fontSize: 18, fontWeight: 800, color: 'var(--duo-dark)', margin: 0, lineHeight: 1.4, ...style }} {...props}>{children}</h4>
}
export function Body({ children, style, className = '', ...props }: TextProps) {
  return <p className={className} style={{ fontSize: 16, fontWeight: 600, color: 'var(--duo-gray-600)', margin: 0, lineHeight: 1.6, ...style }} {...props}>{children}</p>
}
export function Small({ children, style, className = '', ...props }: TextProps) {
  return <p className={className} style={{ fontSize: 14, fontWeight: 600, color: 'var(--duo-gray-400)', margin: 0, lineHeight: 1.5, ...style }} {...props}>{children}</p>
}
export function Caption({ children, style, className = '', ...props }: TextProps) {
  return <span className={className} style={{ fontSize: 12, fontWeight: 700, color: 'var(--duo-gray-400)', textTransform: 'uppercase', letterSpacing: '0.5px', ...style }} {...props}>{children}</span>
}
export function Label({ children, style, className = '', ...props }: TextProps) {
  return <span className={className} style={{ fontSize: 13, fontWeight: 800, color: 'var(--duo-gray-600)', textTransform: 'uppercase', letterSpacing: '0.6px', ...style }} {...props}>{children}</span>
}
export function Subtitle({ children, style, className = '', ...props }: TextProps) {
  return <p className={className} style={{ fontSize: 17, fontWeight: 700, color: 'var(--duo-gray-600)', margin: 0, lineHeight: 1.55, ...style }} {...props}>{children}</p>
}
