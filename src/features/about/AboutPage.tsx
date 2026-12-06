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
            <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-navy sm:text-4xl">
              {copy.aboutTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
              {copy.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="border border-gold/35 bg-navy p-7 text-white outline outline-1 outline-gold/15 -outline-offset-[8px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              {copy.qualityKicker}
            </p>
            <ul className="mt-5 space-y-3">
              {copy.badges.map((badge) => (
                <li
                  key={badge}
                  className="border border-gold/30 bg-navy-light px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  {badge}
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs leading-6 text-white/80">
              {copy.qualityPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <section className="border-t border-gold/20 bg-navy py-16 text-white">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="border border-gold/35 bg-navy-light p-6 text-center outline outline-1 outline-gold/15 -outline-offset-[6px]"
            >
              <h3 className="font-display text-xl font-semibold text-white">{pillar.title}</h3>
              <div className="mx-auto my-2.5 h-[1px] w-8 bg-gold/60" aria-hidden="true" />
              <p className="text-xs leading-6 text-white/75">{pillar.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <ContactCta />
    </>
  )
}
