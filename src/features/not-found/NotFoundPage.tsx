import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function NotFoundPage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.notFoundTitle)

  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
        {copy.page.notFoundTitle}
      </h1>
      <p className="mt-3 text-base text-muted">{copy.page.notFoundText}</p>
      <div className="mt-7">
        <PillLink to="/" variant="primary">
          {copy.page.notFoundCta}
        </PillLink>
      </div>
    </Container>
  )
}
