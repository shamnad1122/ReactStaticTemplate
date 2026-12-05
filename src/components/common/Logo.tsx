import { useLocale } from '@/app/useLocale.ts'

export function Logo({
  compact = false,
  inverted = false,
}: {
  compact?: boolean
  inverted?: boolean
}) {
  const { copy } = useLocale()

  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 56 44" className="h-10 w-12 shrink-0" aria-hidden="true">
        <rect
          x="2"
          y="2"
          width="52"
          height="40"
          rx="8"
          fill={inverted ? '#0D5268' : '#DDF3F1'}
        />
        <path
          d="M8 24c8-7 14-7 20 0s12 7 20 0"
          fill="none"
          stroke={inverted ? '#DDF3F1' : '#082B3A'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M8 32c8-5.5 14-5.5 20 0s12 5.5 20 0"
          fill="none"
          stroke="#087F83"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M34 11c5 1.4 8 5.2 8 5.2s-4 0-6.8 1.5c-2.6 1.3-5.2-1.3-5.2-1.3s1.2-4 4-5.4z"
          fill={inverted ? '#FFFFFF' : '#0D5268'}
        />
      </svg>
      <span className={`leading-tight ${compact ? 'max-w-[14rem]' : 'max-w-[16rem] sm:max-w-[20rem]'}`}>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
            inverted ? 'text-aqua/85' : 'text-teal'
          }`}
        >
          {copy.brandKicker}
        </span>
        <span
          className={`block font-display text-xs font-bold leading-snug tracking-wide sm:text-sm ${
            inverted ? 'text-white' : 'text-navy'
          }`}
        >
          {copy.brandName}
        </span>
      </span>
    </span>
  )
}
