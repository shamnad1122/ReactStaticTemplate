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
        <Container className="grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <img
              src={copy.aboutImage}
              alt={copy.aboutImageAlt}
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
            />
            <img
              src={copy.qualityImage}
              alt={copy.qualityImageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full rounded-2xl object-cover shadow-sm"
            />
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              {copy.aboutTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-muted">
              {copy.aboutParagraphs.map((paragraph) => (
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
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-offwhite py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-xl border border-line bg-white p-6 shadow-xs"
            >
              <h3 className="font-display text-lg font-bold text-navy">{pillar.title}</h3>
              <p className="mt-2.5 text-sm leading-6 text-muted">{pillar.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <ContactCta />
    </>
  )
}
