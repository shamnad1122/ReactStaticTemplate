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
    <section className="relative overflow-hidden border-b border-line bg-mist">
      <img
        src={backgroundImage}
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-200"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-mist/40 via-mist/20 to-mist/1"
        aria-hidden="true"
      />
      <Container className="relative py-12 sm:py-16">
        {kicker ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span>{kicker}</span>
          </div>
        ) : null}
        <h1 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-navy font-bold sm:text-base">{intro}</p>
      </Container>
    </section>
  )
}
