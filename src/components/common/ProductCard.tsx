import type { ProductItem } from '@/content/types.ts'

export function ProductCard({
  product,
  categoryLabel,
}: {
  product: ProductItem
  categoryLabel: string
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-offwhite">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-aqua px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ocean">
            {categoryLabel}
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="mt-0.5 text-xs italic text-muted" dir="ltr">
          {product.scientificName}
        </p>
        <p className="mt-2.5 text-sm leading-6 text-muted">{product.summary}</p>
      </div>
    </article>
  )
}
