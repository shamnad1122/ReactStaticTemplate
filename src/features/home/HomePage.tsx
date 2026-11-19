import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { AboutPreview, ValueCards } from '@/features/home/components/AboutPreview.tsx'
import { Partners, ProductBand } from '@/features/home/components/ProductBand.tsx'

export function HomePage() {
  const { copy } = useLocale()
  usePageTitle(copy.nav.home)

  return (
    <>
      <img src={copy.heroImage} alt={copy.heroAlt} className="h-[280px] w-full object-cover sm:h-[420px] lg:h-[520px]" />
      <AboutPreview />
      <ValueCards />
      {copy.showcases.map((item) => (
        <ProductBand key={item.id} item={item} />
      ))}
      <Partners />
    </>
  )
}
