import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'light'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-teal text-white hover:bg-ocean focus-visible:outline-teal shadow-sm',
  secondary:
    'bg-white text-navy ring-1 ring-line hover:bg-offwhite focus-visible:outline-ocean',
  light:
    'bg-white text-navy hover:bg-aqua focus-visible:outline-white shadow-sm',
}

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2'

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
