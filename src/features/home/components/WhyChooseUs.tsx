import type { ReactNode } from 'react'
import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import type { PillarItem } from '@/content/types.ts'

const pillarIcons: Record<PillarItem['id'], ReactNode> = {
  quality: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l7 3.5v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6.5L12 3z" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  freshness: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
  handling: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18" />
    </svg>
  ),
  supply: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 17l2-7h14l2 7M5 10V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v4" />
      <path d="M2 19c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0" strokeLinecap="round" />
    </svg>
  ),
}

export function WhyChooseUs() {
  const { copy } = useLocale()

  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            {copy.whyKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {copy.whyTitle}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">{copy.whySubtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-xl border border-line bg-offwhite p-6 transition hover:border-teal/40"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-aqua text-ocean">
                {pillarIcons[pillar.id]}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{pillar.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
