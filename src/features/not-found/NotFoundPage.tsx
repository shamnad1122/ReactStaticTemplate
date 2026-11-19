import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function NotFoundPage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.notFoundTitle)

  return (
    <Container className="py-24 text-center">
      <h1 className="text-3xl font-semibold text-sea">{copy.page.notFoundTitle}</h1>
      <p className="mt-3 text-body">{copy.page.notFoundText}</p>
      <div className="mt-6">
        <PillLink to="/">{copy.page.notFoundCta}</PillLink>
      </div>
    </Container>
  )
}
