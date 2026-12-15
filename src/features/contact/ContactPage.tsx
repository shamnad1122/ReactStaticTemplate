import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { companyConfig } from '@/content/company.ts'

export function ContactPage() {
  const { copy } = useLocale()
  usePageTitle(copy.page.contactTitle, copy.page.contactMetaDescription)

  return (
    <>
      <PageIntro
        kicker={copy.brandKicker}
        title={copy.page.contactTitle}
        intro={copy.page.contactIntro}
      />

      <section className="bg-offwhite py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Direct WhatsApp Inquiry Card */}
          <div className="flex flex-col justify-between border border-line bg-white p-8 shadow-xs sm:p-10">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366]/15 text-[#1ebe5b]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.4 1.02-.4.12 0 .23 0 .33.01.3.01.45-.05.7.54.24.58.84 2 .91 2.15.08.14.12.32.02.51-.1.19-.14.31-.28.48-.14.16-.29.36-.41.48-.14.14-.28.29-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.1 1.54.73 1.8.86.27.13.44.2.51.31.06.11.06.64-.18 1.32z" />
                </svg>
              </div>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Direct Export Inquiries
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-navy sm:text-4xl">
                Connect via WhatsApp
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
                All product inquiries, bulk export orders, and specification requests are handled directly through WhatsApp for fast and personal assistance.
              </p>
              {companyConfig.phone ? (
                <p className="mt-4 text-sm font-semibold text-ink">
                  WhatsApp / Mobile: <span className="text-navy">{companyConfig.phone}</span>
                </p>
              ) : null}
            </div>

            {copy.whatsappNumber ? (
              <div className="mt-8">
                <a
                  href={`https://wa.me/${copy.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#25d366] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-[#1ebe5b]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.4 1.02-.4.12 0 .23 0 .33.01.3.01.45-.05.7.54.24.58.84 2 .91 2.15.08.14.12.32.02.51-.1.19-.14.31-.28.48-.14.16-.29.36-.41.48-.14.14-.28.29-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.1 1.54.73 1.8.86.27.13.44.2.51.31.06.11.06.64-.18 1.32z" />
                  </svg>
                  <span>{copy.ctaWhatsapp}</span>
                </a>
              </div>
            ) : null}
          </div>

          {/* Company Information Sidebar */}
          <aside className="space-y-6 border border-gold/30 bg-navy p-6 text-sm text-white sm:p-8">
            <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-gold">
              {copy.page.companyInfoTitle}
            </h2>
            <div className="space-y-3 border-b border-white/10 pb-5">
              <p className="font-semibold text-white">{companyConfig.name}</p>
              {companyConfig.contactPerson ? (
                <p className="text-gold">
                  {companyConfig.contactPerson}
                  {companyConfig.contactRole ? ` — ${companyConfig.contactRole}` : ''}
                </p>
              ) : null}
              <p className="text-white/80">{copy.locationLabel}</p>
              <p className="text-xs text-white/65">
                {companyConfig.storageCapacity} • {companyConfig.productionCapacity}
              </p>
            </div>
            {companyConfig.address || companyConfig.phone || companyConfig.email ? (
              <div className="space-y-2.5 text-white/85">
                {companyConfig.address ? <p>{companyConfig.address}</p> : null}
                {companyConfig.phone ? (
                  <p dir="ltr">
                    <a
                      href={`tel:+91${companyConfig.phone.replace(/[^\d]/g, '')}`}
                      className="text-gold hover:underline"
                    >
                      Mob: {companyConfig.phone}
                    </a>
                  </p>
                ) : null}
                {companyConfig.email ? (
                  <p dir="ltr">
                    <a href={`mailto:${companyConfig.email}`} className="text-gold hover:underline">
                      {companyConfig.email}
                    </a>
                  </p>
                ) : null}
              </div>
            ) : null}
          </aside>
        </Container>
      </section>
    </>
  )
}
