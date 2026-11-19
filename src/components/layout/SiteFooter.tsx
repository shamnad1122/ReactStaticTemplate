import { useLocale } from '@/app/useLocale.ts'
import { Logo } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function SiteFooter() {
  const { copy } = useLocale()

  return (
    <footer className="bg-gradient-to-b from-[#176eae] to-sea-deep text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.1fr_1fr_1fr_1fr]">
        <div>
          <div className="rounded-xl bg-white/95 p-3 text-ink">
            <Logo compact />
          </div>
          <div className="mt-5 flex gap-3">
            {['Facebook', 'X', 'Instagram', 'YouTube'].map((name) => (
              <a
                key={name}
                href="https://example.com"
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-xs"
              >
                {name.slice(0, 1)}
              </a>
            ))}
          </div>
        </div>
        {copy.offices.map((office) => (
          <div key={office.id} className="space-y-3 text-sm">
            <p className="flex gap-2 font-semibold">
              <PinIcon />
              <span>{office.place}</span>
            </p>
            <p>
              <a
                href={`tel:${office.phone.replace(/[^\d+]/g, '')}`}
                dir="ltr"
                className="inline-block hover:underline"
              >
                {office.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${office.email}`} dir="ltr" className="inline-block hover:underline">
                {office.email}
              </a>
            </p>
            <p className="text-white/85">{office.hours}</p>
          </div>
        ))}
      </Container>
      <div className="border-t border-white/15">
        <Container className="space-y-1 py-4 text-center text-xs text-white/80">
          <p>{copy.rights}</p>
          <p>{copy.photoCredit}</p>
        </Container>
      </div>
    </footer>
  )
}
