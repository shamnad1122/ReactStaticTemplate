import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { ProductCard } from '@/components/common/ProductCard.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { PillButton } from '@/components/ui/PillButton.tsx'
import type { ProductCategory } from '@/content/types.ts'

type Filter = 'all' | ProductCategory

const validCategories = new Set<ProductCategory>([
  'shrimp-prawns',
  'cephalopods',
  'lobsters',
  'crabs',
  'fish',
])

export function ProductsPage() {
  const { copy } = useLocale()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  usePageTitle(copy.page.productsTitle, copy.page.productsMetaDescription)

  const paramCat = searchParams.get('category') as ProductCategory | null
  const activeFilter: Filter = paramCat && validCategories.has(paramCat) ? paramCat : 'all'

  function selectFilter(next: Filter) {
    if (next === 'all') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category: next }, { replace: true })
    }
  }

  const categoryLabels = useMemo(
    () => Object.fromEntries(copy.categories.map((c) => [c.id, c.label])),
    [copy.categories],
  )

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: copy.products.length }
    for (const product of copy.products) {
      map[product.category] = (map[product.category] ?? 0) + 1
    }
    return map
  }, [copy.products])

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return copy.products.filter((product) => {
      if (activeFilter !== 'all' && product.category !== activeFilter) {
        return false
      }
      if (!q) return true
      return (
        product.name.toLowerCase().includes(q) ||
        product.scientificName.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q)
      )
    })
  }, [copy.products, activeFilter, query])

  const countText = copy.page.showingCount
    .replace('{count}', String(filteredProducts.length))
    .replace('{total}', String(copy.products.length))

  return (
    <>
      <PageIntro
        kicker={copy.featuredKicker}
        title={copy.page.productsTitle}
        intro={copy.page.productsIntro}
        backgroundImage="/images/products-banner.jpg"
      />

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-4 border border-line bg-offwhite p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={copy.page.productsTitle}>
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                onClick={() => selectFilter('all')}
                className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider transition sm:text-xs ${
                  activeFilter === 'all'
                    ? 'bg-navy text-gold'
                    : 'border border-line bg-white text-ink hover:border-gold hover:text-navy'
                }`}
              >
                {copy.page.filterAll} ({counts.all})
              </button>
              {copy.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat.id}
                  onClick={() => selectFilter(cat.id)}
                  className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider transition sm:text-xs ${
                    activeFilter === cat.id
                      ? 'bg-navy text-gold'
                      : 'border border-line bg-white text-ink hover:border-gold hover:text-navy'
                  }`}
                >
                  {cat.label} ({counts[cat.id] ?? 0})
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.page.searchPlaceholder}
                aria-label={copy.page.searchPlaceholder}
                className="w-full border border-line bg-white py-2 ps-9 pe-3 text-sm text-ink outline-none transition focus:border-gold"
              />
            </div>
          </div>

          <p className="mt-6 text-xs font-medium uppercase tracking-wider text-muted">{countText}</p>

          {filteredProducts.length === 0 ? (
            <div className="mt-8 border border-line bg-offwhite p-12 text-center">
              <p className="text-base text-muted">{copy.page.noResults}</p>
              <div className="mt-5">
                <PillButton
                  variant="primary"
                  onClick={() => {
                    setQuery('')
                    selectFilter('all')
                  }}
                >
                  {copy.page.resetFilters}
                </PillButton>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryLabel={categoryLabels[product.category] ?? product.category}
                />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
