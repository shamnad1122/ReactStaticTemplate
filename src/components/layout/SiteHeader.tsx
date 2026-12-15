import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { CompassEmblem } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center border-b-2 py-2 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 ${
    isActive
      ? 'border-teal text-teal'
      : 'border-transparent text-navy/85 hover:text-teal'
  }`

export function SiteHeader() {
  const { copy } = useLocale()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/about', label: copy.nav.about, end: false },
    { to: '/products', label: copy.nav.products, end: false },
  ]

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        {/* Top-Left Logo */}
        <NavLink
          to="/"
          end
          onClick={() => setOpen(false)}
          aria-label={copy.brandName}
          className="flex shrink-0 items-center gap-3 transition hover:opacity-90"
        >
          <CompassEmblem className="h-11 w-16 shrink-0" />
          <span className="hidden items-center gap-2 font-display text-base font-bold tracking-tight text-navy sm:inline-flex">
            <span>Asian Marine</span>
            <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
          </span>
        </NavLink>

        {/* Center/Right Navigation (Desktop) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label={copy.nav.home}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/#why-choose-us"
            className="inline-flex items-center border-b-2 border-transparent py-2 text-xs font-semibold tracking-wide whitespace-nowrap text-navy/85 transition-colors duration-200 hover:text-teal"
          >
            {copy.nav.whyUs}
          </Link>
        </nav>

        {/* Right CTA (Desktop) */}
        <div className="hidden items-center lg:flex">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                isActive
                  ? 'bg-teal-dark text-white'
                  : 'bg-teal text-white hover:bg-teal-dark'
              }`
            }
          >
            {copy.nav.contact}
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-navy transition hover:border-teal hover:text-teal lg:hidden"
          aria-expanded={open}
          aria-label={open ? copy.closeLabel : copy.menuLabel}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">{open ? copy.closeLabel : copy.menuLabel}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {/* Mobile Dropdown */}
      {open ? (
        <nav className="border-t border-line bg-white lg:hidden" aria-label={copy.nav.home}>
          <Container className="flex flex-col gap-2 py-4">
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
            <Link
              to="/#why-choose-us"
              onClick={() => setOpen(false)}
              className="inline-flex items-center border-b-2 border-transparent py-2 text-xs font-semibold tracking-wide text-navy/85 transition hover:text-teal"
            >
              {copy.nav.whyUs}
            </Link>
            <div className="mt-2 border-t border-line pt-4">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-lg bg-teal px-4 py-3 text-xs font-semibold tracking-wide text-white shadow-xs transition hover:bg-teal-dark"
              >
                {copy.nav.contact}
              </Link>
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
