import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { Logo } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 py-1 text-sm font-semibold transition ${
    isActive
      ? 'border-teal text-ocean'
      : 'border-transparent text-ink hover:text-ocean'
  }`

export function SiteHeader() {
  const { copy, toggleLocale } = useLocale()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/about', label: copy.nav.about, end: false },
    { to: '/products', label: copy.nav.products, end: false },
    { to: '/contact', label: copy.nav.contact, end: false },
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-sm">
      <Container className="flex items-center justify-between gap-4 py-3.5">
        <NavLink to="/" end onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex" aria-label={copy.nav.home}>
          {links.slice(0, 3).map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/#why-choose-us"
            className="border-b-2 border-transparent py-1 text-sm font-semibold text-ink transition hover:text-ocean"
          >
            {copy.nav.whyUs}
          </Link>
          <NavLink to="/contact" className={linkClass}>
            {copy.nav.contact}
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink transition hover:border-ocean hover:text-ocean"
          >
            {copy.nav.language}
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-ocean"
          >
            {copy.nav.getInTouch}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-navy lg:hidden"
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
            {links.slice(0, 3).map((link) => (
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
            <Link
              to="/#why-choose-us"
              onClick={() => setOpen(false)}
              className="border-b-2 border-transparent py-1 text-sm font-semibold text-ink hover:text-ocean"
            >
              {copy.nav.whyUs}
            </Link>
            <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>
              {copy.nav.contact}
            </NavLink>
            <div className="mt-2 flex items-center gap-3 border-t border-line pt-3">
              <button
                type="button"
                onClick={() => {
                  toggleLocale()
                  setOpen(false)
                }}
                className="rounded-lg border border-line px-3.5 py-2 text-xs font-semibold text-ink"
              >
                {copy.nav.language}
              </button>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white"
              >
                {copy.nav.getInTouch}
              </Link>
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
