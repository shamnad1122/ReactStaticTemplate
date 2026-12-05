import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { companyConfig } from '@/content/company.ts'
import type { ProductItem } from '@/content/types.ts'

export function ProductModal({
  product,
  categoryLabel,
  onClose,
}: {
  product: ProductItem
  categoryLabel: string
  onClose: () => void
}) {
  const { copy, locale } = useLocale()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const inquiryText =
    locale === 'ar'
      ? `مرحبًا، أود الاستفسار عن: ${product.name}`
      : `Hello, I would like to inquire about ${product.name}.`

  const whatsappLabel =
    locale === 'ar' ? 'استفسار عبر واتساب' : 'Inquire on WhatsApp'

  const whatsappHref = companyConfig.whatsapp
    ? `https://wa.me/${companyConfig.whatsapp.replace(/[^\d]/g, '')}?text=${encodeURIComponent(inquiryText)}`
    : null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${product.id}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeLabel}
          className="absolute top-3 end-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-navy shadow-sm transition hover:bg-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="aspect-[4/3] w-full overflow-hidden bg-offwhite">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6">
          <span className="inline-flex items-center rounded-md bg-aqua px-2.5 py-1 text-xs font-semibold tracking-wide text-ocean">
            {categoryLabel}
          </span>
          <h2
            id={`modal-title-${product.id}`}
            className="mt-3 font-display text-2xl font-bold text-ink"
          >
            {product.name}
          </h2>
          <p className="mt-0.5 text-xs italic text-muted" dir="ltr">
            {product.scientificName}
          </p>
          <p className="mt-2.5 text-sm leading-6 text-muted">{product.summary}</p>

          <div className="mt-6">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25d366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5b]"
              >
                {whatsappLabel}
              </a>
            ) : (
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy"
              >
                {copy.nav.contact}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
