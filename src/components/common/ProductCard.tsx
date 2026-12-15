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
      <article className="group flex flex-col overflow-hidden bg-white transition duration-200 hover:-translate-y-0.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex flex-1 cursor-pointer flex-col text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F4F5] p-2">
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute start-3 top-3 bg-navy/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold backdrop-blur-xs">
              {categoryLabel}
            </span>
          </div>
          <div className="flex flex-1 flex-col items-center px-3 pt-4 pb-5 text-center">
            <h3 className="font-display text-xl font-semibold leading-snug text-ink">
              {product.name}
            </h3>
            <div className="my-2.5 h-[1px] w-8 bg-gold" aria-hidden="true" />
            <p className="text-[11px] italic text-muted" dir="ltr">
              {product.scientificName}
            </p>
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted">{product.summary}</p>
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
