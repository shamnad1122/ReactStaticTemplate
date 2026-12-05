import { useEffect } from 'react'
import { useLocale } from '@/app/useLocale.ts'

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector(selector)
  if (element) {
    element.setAttribute('content', content)
  }
}

export function usePageTitle(title: string, description?: string) {
  const { copy } = useLocale()

  useEffect(() => {
    const fullTitle = `${copy.brandName} | ${title}`
    document.title = fullTitle
    setMetaContent('meta[property="og:title"]', fullTitle)
    setMetaContent('meta[name="twitter:title"]', fullTitle)

    if (description) {
      setMetaContent('meta[name="description"]', description)
      setMetaContent('meta[property="og:description"]', description)
      setMetaContent('meta[name="twitter:description"]', description)
    }
  }, [title, description, copy.brandName])
}
