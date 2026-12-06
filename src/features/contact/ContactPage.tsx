import { useState } from 'react'
import type { FormEvent } from 'react'
import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { PillButton } from '@/components/ui/PillButton.tsx'
import { companyConfig } from '@/content/company.ts'

interface ContactValues {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const emptyValues: ContactValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export function ContactPage() {
  const { copy } = useLocale()
  const [values, setValues] = useState<ContactValues>(emptyValues)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  usePageTitle(copy.page.contactTitle, copy.page.contactMetaDescription)

  function update(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    const complete =
      values.name.trim().length > 1 &&
      emailReady &&
      values.subject.trim().length > 1 &&
      values.message.trim().length > 5

    if (!complete) {
      setError(copy.page.formError)
      setSent(false)
      return
    }

    setError('')
    setSent(true)
  }

  return (
    <>
      <PageIntro
        kicker={copy.brandKicker}
        title={copy.page.contactTitle}
        intro={copy.page.contactIntro}
      />

      <section className="bg-offwhite py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          {sent ? (
            <div className="border border-line bg-white p-8 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center bg-navy text-gold">
                <svg viewBox="0 0 20 20" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0l-3.25-3.27a1 1 0 1 1 1.42-1.41l2.54 2.55 6.54-6.58a1 1 0 0 1 1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="mt-4 text-base leading-7 text-ink">{copy.page.formSuccess}</p>
              <div className="mt-6">
                <PillButton
                  variant="primary"
                  onClick={() => {
                    setSent(false)
                    setValues(emptyValues)
                  }}
                >
                  {copy.page.formReset}
                </PillButton>
              </div>
            </div>
          ) : (
            <form
              className="space-y-5 border border-line bg-white p-6 shadow-xs sm:p-8"
              onSubmit={onSubmit}
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label={copy.page.formName}
                  value={values.name}
                  onChange={(value) => update('name', value)}
                />
                <Field
                  label={copy.page.formEmail}
                  type="email"
                  value={values.email}
                  onChange={(value) => update('email', value)}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label={copy.page.formPhone}
                  value={values.phone}
                  onChange={(value) => update('phone', value)}
                />
                <Field
                  label={copy.page.formSubject}
                  value={values.subject}
                  onChange={(value) => update('subject', value)}
                />
              </div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                {copy.page.formMessage}
                <textarea
                  value={values.message}
                  onChange={(event) => update('message', event.target.value)}
                  rows={5}
                  className="mt-1.5 w-full border border-line bg-offwhite px-3.5 py-2.5 text-sm font-normal text-ink outline-none transition focus:border-gold focus:bg-white"
                />
              </label>
              {error ? (
                <p role="alert" className="bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                  {error}
                </p>
              ) : null}
              <PillButton type="submit" variant="primary">
                {copy.page.formSubmit}
              </PillButton>
            </form>
          )}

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
            {copy.whatsappNumber ? (
              <div className="pt-2">
                <a
                  href={`https://wa.me/${copy.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center border border-white/25 bg-ocean px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy"
                >
                  {copy.ctaWhatsapp}
                </a>
              </div>
            ) : null}
          </aside>
        </Container>
      </section>
    </>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full border border-line bg-offwhite px-3.5 py-2.5 text-sm font-normal text-ink outline-none transition focus:border-gold focus:bg-white"
      />
    </label>
  )
}
