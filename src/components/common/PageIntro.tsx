import { Container } from '@/components/layout/Container.tsx'

export function PageIntro({
  title,
  intro,
  kicker,
}: {
  title: string
  intro: string
  kicker?: string
}) {
  return (
    <section className="border-b border-line bg-navy text-white">
      <Container className="py-12 sm:py-16">
        {kicker ? (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-aqua">{kicker}</p>
        ) : null}
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-aqua/85">{intro}</p>
      </Container>
    </section>
  )
}
