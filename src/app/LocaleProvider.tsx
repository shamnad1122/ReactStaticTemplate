import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LocaleContext } from '@/app/localeContext.ts'
import type { Locale } from '@/content/types.ts'
import { siteContent } from '@/content/site.ts'

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = siteContent[locale].dir
    document.title = siteContent[locale].brandName
  }, [locale])

  const value = useMemo(
    () => ({
      locale,
      copy: siteContent[locale],
      toggleLocale: () => {
        setLocale((current) => (current === 'en' ? 'ar' : 'en'))
      },
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
