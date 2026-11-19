import { useState } from 'react'
import type { FormEvent } from 'react'
import { usePageTitle } from '@/app/usePageTitle.ts'
import { useLocale } from '@/app/useLocale.ts'
import { PageIntro } from '@/components/common/PageIntro.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { PillButton } from '@/components/ui/PillButton.tsx'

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
  usePageTitle(copy.page.contactTitle)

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
      <PageIntro title={copy.page.contactTitle} intro={copy.page.contactIntro} />
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr]">
        {sent ? (
          <div className="rounded-2xl bg-paper p-8">
            <p className="text-base leading-7 text-ink">{copy.page.formSuccess}</p>
            <div className="mt-6">
              <PillButton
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
          <form className="space-y-4" onSubmit={onSubmit} noValidate>
            <Field label={copy.page.formName} value={values.name} onChange={(value) => update('name', value)} />
            <Field
              label={copy.page.formEmail}
              type="email"
              value={values.email}
              onChange={(value) => update('email', value)}
            />
            <Field label={copy.page.formPhone} value={values.phone} onChange={(value) => update('phone', value)} />
            <Field
              label={copy.page.formSubject}
              value={values.subject}
              onChange={(value) => update('subject', value)}
            />
            <label className="block text-sm font-semibold text-ink">
              {copy.page.formMessage}
              <textarea
                value={values.message}
                onChange={(event) => update('message', event.target.value)}
                rows={5}
                className="mt-1 w-full rounded-lg border border-line px-3 py-2.5 font-normal outline-none focus:border-sea"
              />
            </label>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <PillButton type="submit">{copy.page.formSubmit}</PillButton>
          </form>
        )}
        <aside className="space-y-5 rounded-2xl bg-sea-deep p-6 text-sm text-white">
          {copy.offices.map((office) => (
            <div key={office.id}>
              <h2 className="font-semibold">{office.place}</h2>
              <p className="mt-1" dir="ltr">
                {office.phone}
              </p>
              <p dir="ltr">{office.email}</p>
              <p className="text-white/80">{office.hours}</p>
            </div>
          ))}
        </aside>
      </Container>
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
    <label className="block text-sm font-semibold text-ink">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-line px-3 py-2.5 font-normal outline-none focus:border-sea"
      />
    </label>
  )
}
