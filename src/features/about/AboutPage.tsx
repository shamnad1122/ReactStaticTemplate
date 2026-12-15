import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { ContactCta } from '@/features/home/components/ContactCta.tsx'

export function AboutPage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.aboutTitle, copy.page.aboutMetaDescription)

  return (
    <>
      <PageIntro
        kicker={copy.aboutKicker}
        title={copy.page.aboutTitle}
        intro={copy.page.aboutIntro}
      />

      <section className="bg-white py-16">
        <Container className="grid items-start gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              {copy.aboutTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-muted">
              {copy.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-line bg-mist p-7 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                {copy.qualityKicker}
              </p>
            </div>
            <ul className="mt-5 space-y-3">
              {copy.badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-xl border border-line bg-white px-4 py-3 text-xs font-semibold text-navy shadow-2xs"
                >
                  {badge}
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3 border-t border-line pt-5 text-xs leading-6 text-muted">
              {copy.qualityPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0l-3.25-3.27a1 1 0 1 1 1.42-1.41l2.54 2.55 6.54-6.58a1 1 0 0 1 1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line bg-mist py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-line bg-white p-6 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-md"
            >
              <h3 className="font-display text-lg font-bold text-navy">{pillar.title}</h3>
              <div className="my-3 h-0.5 w-8 rounded-full bg-teal/60" aria-hidden="true" />
              <p className="text-xs leading-6 text-muted">{pillar.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <ContactCta />
    </>
  )
}
