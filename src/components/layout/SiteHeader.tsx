import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { CompassEmblem } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center border-b py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.15em] whitespace-nowrap transition ${
    isActive
      ? 'border-gold text-gold'
      : 'border-transparent text-white/85 hover:text-gold'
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
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        {/* Top-Left Logo */}
        <NavLink
          to="/"
          end
          onClick={() => setOpen(false)}
          aria-label={copy.brandName}
          className="flex shrink-0 items-center gap-3 transition hover:opacity-90"
        >
          <CompassEmblem className="h-10 w-16 shrink-0" />
          <span className="hidden font-display text-sm font-semibold tracking-wider text-white uppercase sm:inline">
            Asian Marine
          </span>
        </NavLink>

        {/* Center/Right Navigation (Desktop) */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label={copy.nav.home}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/#why-choose-us"
            className="inline-flex items-center border-b border-transparent py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.15em] whitespace-nowrap text-white/85 transition hover:text-gold"
          >
            {copy.nav.whyUs}
          </Link>
        </nav>

        {/* Right CTA (Desktop) */}
        <div className="hidden items-center lg:flex">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `inline-flex items-center border px-4 py-2 text-[11px] font-semibold uppercase leading-none tracking-[0.15em] whitespace-nowrap transition ${
                isActive
                  ? 'border-gold bg-gold text-navy'
                  : 'border-gold/70 text-gold hover:bg-gold hover:text-navy'
              }`
            }
          >
            {copy.nav.contact}
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 text-gold lg:hidden"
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
        <nav className="border-t border-white/10 bg-navy lg:hidden" aria-label={copy.nav.home}>
          <Container className="flex flex-col gap-3 py-5">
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
              className="inline-flex items-center border-b border-transparent py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.15em] text-white/85 hover:text-gold"
            >
              {copy.nav.whyUs}
            </Link>
            <div className="mt-2 border-t border-white/10 pt-4">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy"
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
