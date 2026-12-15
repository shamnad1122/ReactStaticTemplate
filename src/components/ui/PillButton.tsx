import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'light'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-teal text-white hover:bg-teal-dark focus-visible:outline-teal shadow-sm hover:shadow-md hover:-translate-y-0.5',
  secondary:
    'bg-white text-teal border border-teal hover:bg-teal-soft focus-visible:outline-teal hover:-translate-y-0.5',
  light:
    'bg-white text-navy border border-line hover:bg-mist focus-visible:outline-navy shadow-xs hover:-translate-y-0.5',
}

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold tracking-wide transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2'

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
