import { useState } from 'react'
import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'
import type { ProductCategory } from '@/content/types.ts'

type Filter = 'all' | ProductCategory

export function ProductsPage() {
  const { copy } = useLocale()
  const [filter, setFilter] = useState<Filter>('all')
  usePageTitle(copy.page.productsTitle)

  const filters: Array<{ id: Filter; label: string }> = [
    { id: 'all', label: copy.page.filterAll },
    { id: 'frozen', label: copy.page.filterFrozen },
    { id: 'shellfish', label: copy.page.filterShellfish },
  ]

  const products =
    filter === 'all' ? copy.products : copy.products.filter((product) => product.category === filter)

  return (
    <>
      <PageIntro title={copy.page.productsTitle} intro={copy.page.productsIntro} />
      <Container className="py-14">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                filter === item.id ? 'bg-sea text-white' : 'bg-white text-sea ring-1 ring-sea/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
              <img src={product.image} alt={product.imageAlt} className="h-52 w-full object-cover" />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-sea">
                  {product.category === 'frozen' ? copy.page.filterFrozen : copy.page.filterShellfish}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{product.name}</h2>
                <p className="mt-2 text-sm leading-6 text-body">{product.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </>
  )
}
