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
    <section className="relative overflow-hidden border-t border-line bg-mist pt-16 sm:pt-20">
      <img
        src={copy.heroImage}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
      />
      <div
        className="absolute inset-0 bg-mist/75"
        aria-hidden="true"
      />
      <Container className="relative pb-14 sm:pb-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-white p-8 text-center shadow-[0_12px_36px_-16px_rgba(18,59,74,0.1)] sm:p-12">
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            {copy.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
            {copy.ctaSubtitle}
          </p>

          {submitted ? (
            <div className="mx-auto mt-7 max-w-md rounded-xl border border-teal/30 bg-teal-soft px-5 py-3.5 text-sm font-medium text-teal-dark">
              {copy.page.formSuccess}
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={copy.page.formEmail}
                aria-label={copy.page.formEmail}
                className="h-11 flex-1 rounded-lg border border-line bg-mist/40 px-4 text-sm text-navy outline-none transition placeholder:text-muted focus:border-teal focus:bg-white focus:ring-2 focus:ring-teal/20"
              />
              <button
                type="submit"
                className="h-11 rounded-lg bg-teal px-6 text-xs font-semibold tracking-wide text-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-sm"
              >
                {copy.page.formSubmit}
              </button>
            </form>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs">
            <Link
              to="/contact"
              className="font-semibold text-teal transition hover:text-teal-dark hover:underline"
            >
              {copy.ctaPrimary} →
            </Link>
            {copy.whatsappNumber ? (
              <a
                href={`https://wa.me/${copy.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-navy/80 transition hover:text-teal hover:underline"
              >
                {copy.ctaWhatsapp}
              </a>
            ) : null}
          </div>
        </div>
      </Container>

      {/* Overlapping Logo Emblem into Footer */}
      <div className="pointer-events-none relative z-10 flex justify-center">
        <div className="-mb-7">
          <CompassEmblem className="h-12 w-20 shadow-md sm:h-14 sm:w-24" />
        </div>
      </div>
    </section>
  )
}
