import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { CompassEmblem } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'

export function ContactCta() {
  const { copy } = useLocale()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return
    }
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="relative bg-navy text-white">
      <img
        src={copy.heroImage}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 bg-navy/70" aria-hidden="true" />

      <Container className="relative py-20 text-center sm:py-24">
        <h2 className="font-display text-3xl font-semibold tracking-wide text-white sm:text-4xl">
          {copy.ctaTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/80">
          {copy.ctaSubtitle}
        </p>

        {submitted ? (
          <div className="mx-auto mt-7 max-w-md border border-gold/40 bg-navy/90 px-5 py-3 text-sm text-gold">
            {copy.page.formSuccess}
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={copy.page.formEmail}
              aria-label={copy.page.formEmail}
              className="h-11 flex-1 rounded-xs bg-white px-4 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-gold"
            />
            <button
              type="submit"
              className="h-11 rounded-xs bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition hover:bg-gold-light"
            >
              {copy.page.formSubmit}
            </button>
          </form>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs">
          <Link
            to="/contact"
            className="border-b border-gold/60 pb-0.5 font-medium uppercase tracking-wider text-gold transition hover:border-gold hover:text-gold-light"
          >
            {copy.ctaPrimary}
          </Link>
          {copy.whatsappNumber ? (
            <a
              href={`https://wa.me/${copy.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="border-b border-white/40 pb-0.5 font-medium uppercase tracking-wider text-white/85 transition hover:border-white hover:text-white"
            >
              {copy.ctaWhatsapp}
            </a>
          ) : null}
        </div>
      </Container>

      {/* Overlapping Logo Emblem into Footer */}
      <div className="pointer-events-none relative z-10 flex justify-center">
        <div className="-mb-7">
          <CompassEmblem className="h-12 w-20 sm:h-14 sm:w-24" />
        </div>
      </div>
    </section>
  )
}
