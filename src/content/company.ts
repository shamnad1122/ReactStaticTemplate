export interface CompanyConfig {
  name: string
  shortName: string
  establishedYear: number
  locationSummary: string
  productionCapacity: string
  storageCapacity: string
  phone: string | null
  email: string | null
  address: string | null
  whatsapp: string | null
  social: {
    facebook: string | null
    instagram: string | null
    linkedin: string | null
    youtube: string | null
  }
}

export const companyConfig: CompanyConfig = {
  name: 'Asian Marine Food Products Export Enterprises',
  shortName: 'ASIAN MARINE',
  establishedYear: 2001,
  locationSummary: 'Near Aroor Fishing Harbour, India',
  productionCapacity: 'More than 1,000 MT',
  storageCapacity: 'Over 10,000 MT',
  phone: null,
  email: null,
  address: null,
  whatsapp: null,
  social: {
    facebook: null,
    instagram: null,
    linkedin: null,
    youtube: null,
  },
}
