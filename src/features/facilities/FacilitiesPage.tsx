import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'

export function FacilitiesPage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.facilitiesTitle)

  return (
    <>
      <PageIntro title={copy.page.facilitiesTitle} intro={copy.page.facilitiesIntro} />
      <Container className="grid gap-6 py-14 md:grid-cols-3">
        {copy.facilities.map((facility) => (
          <article key={facility.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <img src={facility.image} alt={facility.imageAlt} className="h-52 w-full object-cover" />
            <div className="p-5">
              <h2 className="text-lg font-semibold text-sea">{facility.name}</h2>
              <p className="mt-2 text-sm leading-6 text-body">{facility.text}</p>
            </div>
          </article>
        ))}
      </Container>
    </>
  )
}
