import { useLocale } from '@/app/useLocale.ts'

export function CompassEmblem({ className = 'h-12 w-20' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-full bg-[#F5EFE2] px-2.5 py-1.5 shadow-md ring-1 ring-gold/60 ${className}`}
    >
      <img
        src="/images/logo-sr.png"
        alt="Asian Marine SR Group Logo"
        className="h-full w-full object-contain"
      />
    </span>
  )
}

export function Logo({
  compact = false,
  inverted = false,
  emblemOnly = false,
}: {
  compact?: boolean
  inverted?: boolean
  emblemOnly?: boolean
}) {
  const { copy } = useLocale()

  if (emblemOnly) {
    return <CompassEmblem className="h-12 w-20 sm:h-14 sm:w-24" />
  }

  return (
    <span className="flex items-center gap-3">
      <CompassEmblem className="h-11 w-16 shrink-0" />
      <span className={`leading-tight ${compact ? 'max-w-[14rem]' : 'max-w-[16rem] sm:max-w-[20rem]'}`}>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${
            inverted ? 'text-gold' : 'text-gold-dark'
          }`}
        >
          {copy.brandKicker}
        </span>
        <span
          className={`block font-display text-sm font-bold leading-snug tracking-wide sm:text-base ${
            inverted ? 'text-white' : 'text-navy'
          }`}
        >
          {copy.brandName}
        </span>
      </span>
    </span>
  )
}
