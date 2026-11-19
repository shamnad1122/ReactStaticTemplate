import { useEffect } from 'react'
import { useLocale } from '@/app/useLocale.ts'

export function usePageTitle(title: string) {
  const { copy } = useLocale()

  useEffect(() => {
    document.title = `${title} | ${copy.brandName}`
  }, [title, copy.brandName])
}
