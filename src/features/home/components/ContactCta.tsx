import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'

export function ContactCta() {
  const { copy } = useLocale()

  return (
    <section className="bg-ocean py-16 text-white">
      <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {copy.ctaTitle}
          </h2>
          <p className="mt-3 text-base leading-7 text-aqua/90">{copy.ctaSubtitle}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <PillLink to="/contact" variant="light">
            {copy.ctaPrimary}
          </PillLink>
          {copy.whatsappNumber ? (
            <a
              href={`https://wa.me/${copy.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-navy/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy/70"
            >
              {copy.ctaWhatsapp}
            </a>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
