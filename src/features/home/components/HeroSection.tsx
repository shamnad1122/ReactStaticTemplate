import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function HeroSection() {
  const { copy } = useLocale()

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={copy.heroImage}
        alt={copy.heroAlt}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/45"
        aria-hidden="true"
      />
      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full border border-aqua/30 bg-navy/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-aqua">
            {copy.heroKicker}
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            {copy.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-aqua/90 sm:text-lg">
            {copy.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <PillLink to="/products" variant="primary">
              {copy.heroPrimaryCta}
            </PillLink>
            <PillLink to="/contact" variant="light">
              {copy.heroSecondaryCta}
            </PillLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
