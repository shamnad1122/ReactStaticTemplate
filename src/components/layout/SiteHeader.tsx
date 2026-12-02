import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { Logo } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 pb-1 text-sm font-semibold transition ${
    isActive ? 'border-[#3b82f6] text-sea' : 'border-transparent text-ink hover:text-sea'
  }`

export function SiteHeader() {
  const { copy, toggleLocale } = useLocale()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/about', label: copy.nav.about, end: false },
    { to: '/facilities', label: copy.nav.facilities, end: false },
    { to: '/products', label: copy.nav.products, end: false },
    { to: '/contact', label: copy.nav.contact, end: false },
  ]
  //hi shammy

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-3">
        <NavLink to="/" end onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </NavLink>
        <nav className="hidden items-center gap-6 lg:flex" aria-label={copy.nav.home}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={toggleLocale}
            className="text-sm font-semibold text-ink hover:text-sea"
          >
            {copy.nav.language}
          </button>
        </nav>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line lg:hidden"
          aria-expanded={open}
          aria-label={open ? copy.closeLabel : copy.menuLabel}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">{open ? copy.closeLabel : copy.menuLabel}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>
      {open ? (
        <nav className="border-t border-line bg-white lg:hidden" aria-label={copy.nav.home}>
          <Container className="flex flex-col gap-3 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <button type="button" onClick={toggleLocale} className="text-start text-sm font-semibold">
              {copy.nav.language}
            </button>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
