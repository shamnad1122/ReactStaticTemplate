import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'

export function AboutPage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.aboutTitle)

  return (
    <>
      <PageIntro title={copy.page.aboutTitle} intro={copy.page.aboutIntro} />
      <Container className="grid items-start gap-10 py-14 lg:grid-cols-2">
        <img
          src={copy.aboutImage}
          alt={copy.aboutImageAlt}
          className="h-80 w-full rounded-3xl object-cover"
        />
        <div className="space-y-4 text-[15px] leading-7 text-body">
          {copy.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </>
  )
}
