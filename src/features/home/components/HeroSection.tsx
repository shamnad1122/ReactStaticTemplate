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
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1A2A]/90 via-[#0B1A2A]/65 to-[#0B1A2A]/25"
        aria-hidden="true"
      />
      <Container className="relative py-24 sm:py-32 lg:py-40">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            {copy.heroKicker}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.08] tracking-wide text-white sm:text-5xl lg:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl font-display text-lg leading-relaxed text-white/90 sm:text-xl">
            {copy.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillLink to="/products" variant="outline-gold">
              <span>{copy.heroPrimaryCta}</span>
              <span aria-hidden="true">→</span>
            </PillLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
