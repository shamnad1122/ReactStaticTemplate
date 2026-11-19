import { createContext } from 'react'
import type { Locale, SiteCopy } from '@/content/types.ts'

export interface LocaleContextValue {
  locale: Locale
  copy: SiteCopy
  toggleLocale: () => void
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
