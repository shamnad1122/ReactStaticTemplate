import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'
import { companyConfig } from '@/content/company.ts'

export function SiteFooter() {
  const { copy } = useLocale()

  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {copy.brandName}
            </p>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/75">{copy.locationLabel}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-white/65">
            {companyConfig.storageCapacity} • {companyConfig.productionCapacity}
          </p>
          {companyConfig.address ? (
            <p className="mt-1.5 text-xs text-white/65">{companyConfig.address}</p>
          ) : null}
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
            {copy.footerNavTitle}
          </h2>
          <div className="mt-2 h-0.5 w-6 rounded-full bg-gold/80" aria-hidden="true" />
          <ul className="mt-4 space-y-2.5 text-xs text-white/75">
            <li>
              <Link to="/" className="transition hover:text-teal-light">
                {copy.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-teal-light">
                {copy.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/products" className="transition hover:text-teal-light">
                {copy.nav.products}
              </Link>
            </li>
            <li>
              <Link to="/#why-choose-us" className="transition hover:text-teal-light">
                {copy.nav.whyUs}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-teal-light">
                {copy.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
            {copy.footerCategoriesTitle}
          </h2>
          <div className="mt-2 h-0.5 w-6 rounded-full bg-gold/80" aria-hidden="true" />
          <ul className="mt-4 space-y-2.5 text-xs text-white/75">
            {copy.categories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/products?category=${category.id}`}
                  className="transition hover:text-teal-light"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
            {copy.footerInfoTitle}
          </h2>
          <div className="mt-2 h-0.5 w-6 rounded-full bg-gold/80" aria-hidden="true" />
          <ul className="mt-4 space-y-2.5 text-xs text-white/75">
            {companyConfig.contactPerson ? (
              <li className="font-semibold text-white">
                {companyConfig.contactPerson}
                {companyConfig.contactRole ? (
                  <span className="mt-0.5 block text-[11px] font-medium text-gold">
                    {companyConfig.contactRole}
                  </span>
                ) : null}
              </li>
            ) : null}
            {companyConfig.address ? <li>{companyConfig.address}</li> : null}
            {companyConfig.phone ? (
              <li>
                <a
                  href={`tel:+91${companyConfig.phone.replace(/[^\d]/g, '')}`}
                  className="text-teal-light transition hover:text-white hover:underline"
                >
                  Mob: {companyConfig.phone}
                </a>
              </li>
            ) : null}
            {companyConfig.email ? (
              <li>
                <a
                  href={`mailto:${companyConfig.email}`}
                  className="text-teal-light transition hover:text-white hover:underline"
                >
                  {companyConfig.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-center text-[11px] text-white/60 sm:flex-row sm:text-start">
          <p>{copy.rights}</p>
          <p>{copy.photoCredit}</p>
        </Container>
      </div>
    </footer>
  )
}
