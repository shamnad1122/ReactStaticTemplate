import type { Partner } from '@/content/types.ts'

export function PartnerMark({ id }: { id: Partner['id'] }) {
  if (id === 'quay') {
    return (
      <svg viewBox="0 0 120 80" className="mx-auto h-20 w-28" aria-hidden="true">
        <circle cx="60" cy="36" r="22" fill="none" stroke="#1e4f96" strokeWidth="4" />
        <path d="M60 18v36M48 40h24" stroke="#1e4f96" strokeWidth="4" />
        <path d="M42 62h36" stroke="#e07a2f" strokeWidth="4" />
      </svg>
    )
  }

  if (id === 'cedar') {
    return (
      <svg viewBox="0 0 120 80" className="mx-auto h-20 w-28" aria-hidden="true">
        <path d="M60 12l16 28H44z" fill="#1e4f96" />
        <path d="M60 28l20 30H40z" fill="#5ec8ea" />
        <path d="M28 64c14-8 50-8 64 0" fill="none" stroke="#e07a2f" strokeWidth="4" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 120 80" className="mx-auto h-20 w-28" aria-hidden="true">
      <path d="M18 48c16-16 28-16 42 0s26 16 42 0" fill="none" stroke="#1e4f96" strokeWidth="4" />
      <path d="M18 60c16-12 28-12 42 0s26 12 42 0" fill="none" stroke="#5ec8ea" strokeWidth="4" />
      <circle cx="86" cy="24" r="6" fill="#e07a2f" />
    </svg>
  )
}
