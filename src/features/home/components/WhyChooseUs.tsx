import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'

function PillarIcon({ index }: { index: number }) {
  const icons = [
    // Award / Heritage
    <svg key="0" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5L7.5 21l4.5-2.2L16.5 21 15 13.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // Location / Harbour
    <svg key="1" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>,
    // Cold Storage / Snowflake-Cube
    <svg key="2" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" strokeLinecap="round" />
    </svg>,
    // Global Export / Shield Check
    <svg key="3" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
  ]
  return icons[index % icons.length]
}

export function WhyChooseUs() {
  const { copy } = useLocale()

  return (
    <section
      id="why-choose-us"
      className="scroll-mt-20 border-t border-line bg-white py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            {copy.whyKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            {copy.whyTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">{copy.whySubtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className="flex flex-col rounded-2xl border border-line bg-mist/60 p-7 transition duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-white hover:shadow-[0_12px_28px_-14px_rgba(18,59,74,0.12)]"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <PillarIcon index={index} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-xs leading-6 text-muted">{pillar.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
