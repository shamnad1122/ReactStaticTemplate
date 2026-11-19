export type Locale = 'en' | 'ar'
export type ProductCategory = 'frozen' | 'shellfish'

export interface NavCopy {
  home: string
  about: string
  facilities: string
  products: string
  contact: string
  language: string
}

export interface ValueCard {
  id: 'mission' | 'vision' | 'values'
  title: string
  text: string
}

export interface Showcase {
  id: string
  title: string
  text: string
  image: string
  imageAlt: string
  cta: string
}

export interface Partner {
  id: 'quay' | 'cedar' | 'trading'
  name: string
  place: string
  phone: string
  email: string
}

export interface Office {
  id: string
  place: string
  phone: string
  email: string
  hours: string
}

export interface ProductItem {
  id: string
  category: ProductCategory
  name: string
  summary: string
  image: string
  imageAlt: string
}

export interface Facility {
  id: string
  name: string
  text: string
  image: string
  imageAlt: string
}

export interface SiteCopy {
  dir: 'ltr' | 'rtl'
  brandKicker: string
  brandName: string
  brandLegal: string
  heroImage: string
  aboutImage: string
  aboutInset: string
  nav: NavCopy
  heroAlt: string
  aboutTitle: string
  aboutParagraphs: string[]
  aboutImageAlt: string
  aboutInsetAlt: string
  readMore: string
  badges: string[]
  values: ValueCard[]
  showcases: Showcase[]
  partnersTitle: string
  partnersIntro: string
  partners: Partner[]
  offices: Office[]
  rights: string
  photoCredit: string
  whatsappLabel: string
  topLabel: string
  menuLabel: string
  closeLabel: string
  page: {
    aboutTitle: string
    aboutIntro: string
    facilitiesTitle: string
    facilitiesIntro: string
    productsTitle: string
    productsIntro: string
    contactTitle: string
    contactIntro: string
    filterAll: string
    filterFrozen: string
    filterShellfish: string
    formName: string
    formEmail: string
    formPhone: string
    formSubject: string
    formMessage: string
    formSubmit: string
    formSuccess: string
    formError: string
    formReset: string
    notFoundTitle: string
    notFoundText: string
    notFoundCta: string
  }
  products: ProductItem[]
  facilities: Facility[]
}
