import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { ProductCard } from '@/components/common/ProductCard.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function FeaturedProducts() {
  const { copy } = useLocale()
  const categoryLabels = Object.fromEntries(copy.categories.map((c) => [c.id, c.label]))
  const featured = copy.products.filter((product) => product.featured).slice(0, 4)

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            {copy.featuredKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-ink sm:text-4xl">
            {copy.featuredTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">{copy.featuredSubtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryLabel={categoryLabels[product.category] ?? product.category}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {copy.categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="border border-line bg-offwhite px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink transition hover:border-gold hover:text-gold-dark"
            >
              {category.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <PillLink to="/products" variant="primary">
            <span>{copy.viewAllProducts}</span>
            <span aria-hidden="true">→</span>
          </PillLink>
        </div>
      </Container>
    </section>
  )
}
