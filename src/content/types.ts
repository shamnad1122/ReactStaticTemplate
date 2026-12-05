export type Locale = 'en' | 'ar'

export type ProductCategory =
  | 'shrimp-prawns'
  | 'cephalopods'
  | 'lobsters'
  | 'crabs'
  | 'fish'

export interface NavCopy {
  home: string
  about: string
  products: string
  whyUs: string
  contact: string
  getInTouch: string
  language: string
}

export interface PillarItem {
  id: 'quality' | 'freshness' | 'handling' | 'supply'
  title: string
  text: string
}

export interface ProductItem {
  id: string
  category: ProductCategory
  name: string
  scientificName: string
  summary: string
  image: string
  imageAlt: string
  featured?: boolean
}

export interface CategoryMeta {
  id: ProductCategory
  label: string
  description: string
}

export interface SiteCopy {
  dir: 'ltr' | 'rtl'
  brandKicker: string
  brandName: string
  brandTagline: string
  whatsappNumber: string | null
  nav: NavCopy
  heroImage: string
  heroAlt: string
  heroKicker: string
  heroTitle: string
  heroSubtitle: string
  heroPrimaryCta: string
  heroSecondaryCta: string
  aboutImage: string
  aboutInset: string
  aboutKicker: string
  aboutTitle: string
  aboutParagraphs: string[]
  aboutImageAlt: string
  aboutInsetAlt: string
  readMore: string
  badges: string[]
  featuredKicker: string
  featuredTitle: string
  featuredSubtitle: string
  viewAllProducts: string
  whyKicker: string
  whyTitle: string
  whySubtitle: string
  pillars: PillarItem[]
  qualityKicker: string
  qualityTitle: string
  qualityText: string[]
  qualityImage: string
  qualityImageAlt: string
  qualityPoints: string[]
  ctaTitle: string
  ctaSubtitle: string
  ctaPrimary: string
  ctaWhatsapp: string
  footerNavTitle: string
  footerCategoriesTitle: string
  footerInfoTitle: string
  locationLabel: string
  rights: string
  photoCredit: string
  whatsappLabel: string
  topLabel: string
  menuLabel: string
  closeLabel: string
  categories: CategoryMeta[]
  page: {
    homeMetaTitle: string
    homeMetaDescription: string
    aboutTitle: string
    aboutIntro: string
    aboutMetaDescription: string
    productsTitle: string
    productsIntro: string
    productsMetaDescription: string
    contactTitle: string
    contactIntro: string
    contactMetaDescription: string
    filterAll: string
    searchPlaceholder: string
    showingCount: string
    noResults: string
    resetFilters: string
    formName: string
    formEmail: string
    formPhone: string
    formSubject: string
    formMessage: string
    formSubmit: string
    formSuccess: string
    formError: string
    formReset: string
    companyInfoTitle: string
    notFoundTitle: string
    notFoundText: string
    notFoundCta: string
  }
  products: ProductItem[]
}
