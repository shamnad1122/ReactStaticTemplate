import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useLocale } from '@/app/useLocale.ts'
import type { ProductItem } from '@/content/types.ts'

export function ProductDetailModal({
  product,
  categoryLabel,
  onClose,
}: {
  product: ProductItem
  categoryLabel: string
  onClose: () => void
}) {
  const { copy } = useLocale()

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  const includesScientific = product.name
    .toLowerCase()
    .includes(product.scientificName.toLowerCase())
  const productLabel = includesScientific
    ? product.name
    : `${product.name} (${product.scientificName})`
  const enquiryText = `Hello Asian Marine, I would like to enquire about ${productLabel}.`
  const whatsappUrl = copy.whatsappNumber
    ? `https://wa.me/${copy.whatsappNumber}?text=${encodeURIComponent(enquiryText)}`
    : null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`product-modal-title-${product.id}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-15px_rgba(18,59,74,0.3)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeLabel}
          className="absolute end-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-navy shadow-xs transition hover:border-teal hover:bg-teal hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-[4/3] w-full bg-mist sm:aspect-auto sm:h-full">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="h-full w-full object-cover"
            />
            <span className="absolute start-3 top-3 rounded-full border border-line bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-teal shadow-2xs">
              {categoryLabel}
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
                {categoryLabel}
              </p>
              <h2
                id={`product-modal-title-${product.id}`}
                className="mt-1.5 font-display text-2xl font-bold leading-snug text-navy"
              >
                {product.name}
              </h2>
              <p className="mt-1 text-xs italic text-muted" dir="ltr">
                {product.scientificName}
              </p>
              <div className="my-4 h-0.5 w-10 rounded-full bg-gold" aria-hidden="true" />
              <p className="text-sm leading-6 text-muted">{product.summary}</p>
            </div>

            <div className="mt-7">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] hover:shadow-md"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.4 1.02-.4.12 0 .23 0 .33.01.3.01.45-.05.7.54.24.58.84 2 .91 2.15.08.14.12.32.02.51-.1.19-.14.31-.28.48-.14.16-.29.36-.41.48-.14.14-.28.29-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.1 1.54.73 1.8.86.27.13.44.2.51.31.06.11.06.64-.18 1.32z" />
                  </svg>
                  <span>Enquire on WhatsApp</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
