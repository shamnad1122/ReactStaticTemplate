import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'

export function WhyChooseUs() {
  const { copy } = useLocale()

  return (
    <section
      id="why-choose-us"
      className="relative scroll-mt-20 overflow-hidden bg-navy py-16 text-white sm:py-24"
    >
      {/* Subtle etched nautical fish watermarks */}
      <svg
        viewBox="0 0 360 150"
        className="pointer-events-none absolute -start-12 top-6 h-36 w-72 opacity-[0.07]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M52 78 C95 36, 175 28, 252 48 C288 57, 322 66, 344 74 C320 84, 286 96, 250 104 C172 120, 96 112, 52 78 Z"
          stroke="#C8A96A"
          strokeWidth="1.5"
        />
        <path d="M56 78 L16 38 L34 78 L16 118 Z" stroke="#C8A96A" strokeWidth="1.5" />
      </svg>
      <svg
        viewBox="0 0 360 150"
        className="pointer-events-none absolute -end-12 bottom-6 h-36 w-72 -scale-x-100 opacity-[0.07]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M52 78 C95 36, 175 28, 252 48 C288 57, 322 66, 344 74 C320 84, 286 96, 250 104 C172 120, 96 112, 52 78 Z"
          stroke="#C8A96A"
          strokeWidth="1.5"
        />
        <path d="M56 78 L16 38 L34 78 L16 118 Z" stroke="#C8A96A" strokeWidth="1.5" />
      </svg>

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            {copy.whyKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
            {copy.whyTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/70">{copy.whySubtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col items-center justify-center border border-gold/40 bg-navy-light/90 p-7 text-center outline outline-1 outline-gold/20 -outline-offset-[6px] transition hover:border-gold/75"
            >
              <h3 className="font-display text-xl font-semibold leading-snug text-white">
                {pillar.title}
              </h3>
              <div className="my-3 h-[1px] w-8 bg-gold/60" aria-hidden="true" />
              <p className="text-xs leading-6 text-white/75">{pillar.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
