import { useLocale } from '@/app/useLocale.ts'

export function Logo({ compact = false }: { compact?: boolean }) {
  const { copy } = useLocale()

  return (
    <span className="flex items-center gap-3">
      <span className={`leading-tight ${compact ? 'max-w-[9.5rem]' : ''}`}>
        <span className="block text-[11px] font-semibold text-[#e07a2f]">{copy.brandKicker}</span>
        <span className="block text-sm font-bold tracking-wide text-sea sm:text-[15px]">
          {copy.brandName}
        </span>
        <span className="block text-[11px] font-semibold tracking-[0.14em] text-sea/80">
          {copy.brandLegal}
        </span>
      </span>
      <svg viewBox="0 0 72 48" className="h-11 w-16 shrink-0" aria-hidden="true">
        <path d="M4 28c10-10 18-10 28 0s18 10 32 0" fill="none" stroke="#1e4f96" strokeWidth="4" />
        <path d="M4 38c10-8 18-8 28 0s18 8 32 0" fill="none" stroke="#5ec8ea" strokeWidth="4" />
        <path d="M46 10c8 2 12 8 12 8s-6 0-10 2c-4 2-8-2-8-2s2-6 6-8z" fill="#f0a04b" />
      </svg>
    </span>
  )
}
