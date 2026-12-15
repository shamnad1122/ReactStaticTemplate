import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function HeroSection() {
  const { copy } = useLocale()

  return (
    <section className="relative overflow-hidden bg-mist py-14 sm:py-20 lg:py-24">
      <img
        src="/images/ocean-bg.jpg"
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-mist/95 via-mist/80 to-mist/45"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span>{copy.heroKicker}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] text-navy sm:text-4xl lg:text-5xl">
            {copy.heroTitle}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-[17px]">
            {copy.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <PillLink to="/products" variant="primary">
              <span>{copy.heroPrimaryCta}</span>
              <span aria-hidden="true">→</span>
            </PillLink>
            <PillLink to="/contact" variant="secondary">
              <span>{copy.heroSecondaryCta}</span>
            </PillLink>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-line pt-7 sm:grid-cols-3">
            {copy.badges.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-2xs"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                <span className="text-xs font-semibold leading-snug text-navy">{badge}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-2xl border border-line bg-white p-2.5 shadow-[0_20px_50px_-18px_rgba(18,59,74,0.14)]">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-mist">
              <img
                src={copy.heroImage}
                alt={copy.heroAlt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between px-2 py-1 text-xs text-muted">
              <span className="font-medium text-navy">{copy.locationLabel}</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-teal">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                <span>{copy.brandKicker}</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
