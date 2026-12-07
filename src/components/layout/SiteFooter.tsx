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
          <p className="font-display text-lg font-semibold tracking-wide text-white">
            {copy.brandName}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/70">{copy.locationLabel}</p>
          <p className="mt-1 text-xs leading-relaxed text-white/60">
            {companyConfig.storageCapacity} • {companyConfig.productionCapacity}
          </p>
          {companyConfig.address ? (
            <p className="mt-1 text-xs text-white/60">{companyConfig.address}</p>
          ) : null}
        </div>

        <div>
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            {copy.footerNavTitle}
          </h2>
          <ul className="mt-4 space-y-2 text-xs text-white/75">
            <li>
              <Link to="/" className="transition hover:text-gold">
                {copy.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-gold">
                {copy.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/products" className="transition hover:text-gold">
                {copy.nav.products}
              </Link>
            </li>
            <li>
              <Link to="/#why-choose-us" className="transition hover:text-gold">
                {copy.nav.whyUs}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-gold">
                {copy.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            {copy.footerCategoriesTitle}
          </h2>
          <ul className="mt-4 space-y-2 text-xs text-white/75">
            {copy.categories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/products?category=${category.id}`}
                  className="transition hover:text-gold"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            {copy.footerInfoTitle}
          </h2>
          <ul className="mt-4 space-y-2 text-xs text-white/75">
            {companyConfig.contactPerson ? (
              <li className="font-semibold text-white">
                {companyConfig.contactPerson}
                {companyConfig.contactRole ? (
                  <span className="block text-[11px] font-normal text-gold/90">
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
                  className="hover:text-gold"
                >
                  Mob: {companyConfig.phone}
                </a>
              </li>
            ) : null}
            {companyConfig.email ? (
              <li>
                <a href={`mailto:${companyConfig.email}`} className="hover:text-gold">
                  {companyConfig.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-center text-[11px] text-white/55 sm:flex-row sm:text-start">
          <p>{copy.rights}</p>
          <p>{copy.photoCredit}</p>
        </Container>
      </div>
    </footer>
  )
}
