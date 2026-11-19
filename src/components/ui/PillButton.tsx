import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const pillClass =
  'inline-flex items-center justify-center rounded-full bg-sea px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173e78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea'

export function PillLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={pillClass}>
      {children}
    </Link>
  )
}

export function PillButton({
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`${pillClass} ${className}`} {...props} />
}
