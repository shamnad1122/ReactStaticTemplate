import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'light' | 'outline-gold'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gold text-navy hover:bg-gold-light focus-visible:outline-gold shadow-sm',
  secondary:
    'bg-white text-navy ring-1 ring-line hover:ring-gold hover:bg-offwhite focus-visible:outline-navy',
  light:
    'bg-white text-navy hover:bg-aqua focus-visible:outline-white shadow-sm',
  'outline-gold':
    'border border-gold/80 bg-transparent text-white hover:bg-gold hover:text-navy focus-visible:outline-gold',
}

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-xs px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2'

export function PillLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <Link to={to} className={`${baseClass} ${variantClasses[variant]} ${className}`}>
      {children}
    </Link>
  )
}

export function PillButton({
  className = '',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type={type}
      className={`${baseClass} ${variantClasses[variant]} ${className}`}
      {...props}
    />
  )
}
