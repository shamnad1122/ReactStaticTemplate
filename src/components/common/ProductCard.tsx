import { useState } from 'react'
import { useLocale } from '@/app/useLocale.ts'
import { ProductModal } from '@/components/common/ProductModal.tsx'
import { companyConfig } from '@/content/company.ts'
import type { ProductItem } from '@/content/types.ts'

export function ProductCard({
  product,
  categoryLabel,
}: {
  product: ProductItem
  categoryLabel: string
}) {
  const { locale } = useLocale()
  const [open, setOpen] = useState(false)

  const viewDetailsLabel = locale === 'ar' ? 'عرض التفاصيل' : 'View Details'
  const whatsappLabel = locale === 'ar' ? 'استفسار عبر واتساب' : 'Inquire on WhatsApp'

  const inquiryText =
    locale === 'ar'
      ? `مرحبًا، أود الاستفسار عن: ${product.name}`
      : `Hello, I would like to inquire about ${product.name}.`

  const whatsappHref = companyConfig.whatsapp
    ? `https://wa.me/${companyConfig.whatsapp.replace(/[^\d]/g, '')}?text=${encodeURIComponent(inquiryText)}`
    : null

  return (
    <>
      <article
        onClick={() => setOpen(true)}
        className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-md"
      >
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
          <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{product.summary}</p>
          <div className="mt-4 flex gap-2 border-t border-line pt-3">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setOpen(true)
              }}
              className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-lg border border-line bg-offwhite px-3 py-2 text-xs font-semibold text-ink transition hover:border-ocean hover:text-ocean"
            >
              {viewDetailsLabel}
            </button>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#25d366] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1ebe5b]"
              >
                {whatsappLabel}
              </a>
            ) : null}
          </div>
        </div>
      </article>

      {open ? (
        <ProductModal
          product={product}
          categoryLabel={categoryLabel}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </>
  )
}
