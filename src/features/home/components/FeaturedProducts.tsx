import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { ProductCard } from '@/components/common/ProductCard.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function FeaturedProducts() {
  const { copy } = useLocale()
  const categoryLabels = Object.fromEntries(copy.categories.map((c) => [c.id, c.label]))
  const featured = copy.products.filter((product) => product.featured).slice(0, 6)

  return (
    <section className="border-y border-line bg-offwhite py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
              {copy.featuredKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {copy.featuredTitle}
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">{copy.featuredSubtitle}</p>
          </div>
          <div className="shrink-0">
            <PillLink to="/products" variant="primary">
              {copy.viewAllProducts}
            </PillLink>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {copy.categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="rounded-lg border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ocean transition hover:border-teal hover:bg-aqua/50"
            >
              {category.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryLabel={categoryLabels[product.category] ?? product.category}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
