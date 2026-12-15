import { useState } from 'react'
import { ProductDetailModal } from '@/components/common/ProductDetailModal.tsx'
import type { ProductItem } from '@/content/types.ts'

export function ProductCard({
  product,
  categoryLabel,
}: {
  product: ProductItem
  categoryLabel: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_6px_24px_-12px_rgba(18,59,74,0.08)] transition duration-200 hover:-translate-y-1 hover:border-teal/45 hover:shadow-[0_14px_30px_-12px_rgba(22,116,119,0.16)]">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex flex-1 cursor-pointer flex-col text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist p-2.5">
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-xl object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute start-4 top-4 rounded-full border border-line bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-teal shadow-2xs backdrop-blur-xs">
              {categoryLabel}
            </span>
          </div>

          <div className="flex flex-1 flex-col px-5 pt-3 pb-5">
            <h3 className="font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal">
              {product.name}
            </h3>
            <p className="mt-1 text-xs italic text-muted" dir="ltr">
              {product.scientificName}
            </p>
            <p className="mt-2.5 line-clamp-2 text-xs leading-5 text-muted">{product.summary}</p>
            <div className="mt-auto pt-4">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal transition-transform group-hover:translate-x-0.5">
                <span>View specifications</span>
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </button>
      </article>

      {open ? (
        <ProductDetailModal
          product={product}
          categoryLabel={categoryLabel}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  )
}
