import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'

export function QualityHandling() {
  const { copy } = useLocale()

  return (
    <section className="border-t border-line bg-offwhite py-16 sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            {copy.qualityKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {copy.qualityTitle}
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-7 text-muted">
            {copy.qualityText.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {copy.qualityPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm font-medium text-ink">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0l-3.25-3.27a1 1 0 1 1 1.42-1.41l2.54 2.55 6.54-6.58a1 1 0 0 1 1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <img
            src={copy.qualityImage}
            alt={copy.qualityImageAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </Container>
    </section>
  )
}
