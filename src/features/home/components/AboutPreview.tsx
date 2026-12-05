import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function AboutPreview() {
  const { copy } = useLocale()

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-lg pb-12">
          <img
            src={copy.aboutImage}
            alt={copy.aboutImageAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
          />
          <img
            src={copy.aboutInset}
            alt={copy.aboutInsetAlt}
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 end-4 h-36 w-44 rounded-xl object-cover shadow-lg ring-4 ring-white sm:h-40 sm:w-52"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            {copy.aboutKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {copy.aboutTitle}
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-7 text-muted">
            {copy.aboutParagraphs.slice(0, 3).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2.5">
            {copy.badges.map((badge) => (
              <li
                key={badge}
                className="rounded-lg border border-teal/20 bg-aqua/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-ocean"
              >
                {badge}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <PillLink to="/about" variant="primary">
              {copy.readMore}
            </PillLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
