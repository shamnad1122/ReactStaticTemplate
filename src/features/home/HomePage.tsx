import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { AboutPreview } from '@/features/home/components/AboutPreview.tsx'
import { ContactCta } from '@/features/home/components/ContactCta.tsx'
import { FeaturedProducts } from '@/features/home/components/FeaturedProducts.tsx'
import { HeroSection } from '@/features/home/components/HeroSection.tsx'
import { QualityHandling } from '@/features/home/components/QualityHandling.tsx'
import { WhyChooseUs } from '@/features/home/components/WhyChooseUs.tsx'

export function HomePage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.homeMetaTitle, copy.page.homeMetaDescription)

  return (
    <>
      <HeroSection />
      <AboutPreview />
      <FeaturedProducts />
      <WhyChooseUs />
      <QualityHandling />
      <ContactCta />
    </>
  )
}
