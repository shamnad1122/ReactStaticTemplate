import { Container } from '@/components/layout/Container.tsx'

export function PageIntro({
  title,
  intro,
  kicker,
  backgroundImage = '/images/ocean-bg.jpg',
}: {
  title: string
  intro: string
  kicker?: string
  backgroundImage?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-gold/20 bg-navy text-white">
      <img
        src={backgroundImage}
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1A2A]/90 via-[#0B1A2A]/65 to-[#0B1A2A]/45"
        aria-hidden="true"
      />
      <Container className="relative py-14 sm:py-20">
        {kicker ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{kicker}</p>
        ) : null}
        <h1 className="mt-2 font-display text-4xl font-semibold uppercase tracking-wide text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">{intro}</p>
      </Container>
    </section>
  )
}
