export interface CompanyConfig {
  name: string
  shortName: string
  establishedYear: number
  locationSummary: string
  productionCapacity: string
  storageCapacity: string
  contactPerson: string | null
  contactRole: string | null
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
  contactPerson: 'Sumesh Kumar P.C',
  contactRole: 'Regional Manager',
  phone: '8089 043 581',
  email: 'srgroupasianmarine@gmail.com',
  address: '307/12, Thrissur, Kerala, 680583',
  whatsapp: '918089043581',
  social: {
    facebook: null,
    instagram: null,
    linkedin: null,
    youtube: null,
  },
}
