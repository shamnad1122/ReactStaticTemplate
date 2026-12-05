import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { Logo } from '@/components/common/Logo.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { companyConfig } from '@/content/company.ts'

export function SiteFooter() {
  const { copy } = useLocale()

  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.2fr]">
        <div>
          <Logo compact inverted />
          <p className="mt-4 max-w-xs text-sm leading-6 text-aqua/80">{copy.brandTagline}</p>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-aqua">
            {copy.footerNavTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li>
              <Link to="/" className="transition hover:text-aqua">
                {copy.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-aqua">
                {copy.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/products" className="transition hover:text-aqua">
                {copy.nav.products}
              </Link>
            </li>
            <li>
              <Link to="/#why-choose-us" className="transition hover:text-aqua">
                {copy.nav.whyUs}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-aqua">
                {copy.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-aqua">
            {copy.footerCategoriesTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            {copy.categories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/products?category=${category.id}`}
                  className="transition hover:text-aqua"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-aqua">
            {copy.footerInfoTitle}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li>{copy.locationLabel}</li>
            <li>
              {companyConfig.storageCapacity} • {companyConfig.productionCapacity}
            </li>
            {companyConfig.address ? <li>{companyConfig.address}</li> : null}
            {companyConfig.phone ? (
              <li>
                <a
                  href={`tel:${companyConfig.phone.replace(/[^\d+]/g, '')}`}
                  dir="ltr"
                  className="hover:text-aqua hover:underline"
                >
                  {companyConfig.phone}
                </a>
              </li>
            ) : null}
            {companyConfig.email ? (
              <li>
                <a
                  href={`mailto:${companyConfig.email}`}
                  dir="ltr"
                  className="hover:text-aqua hover:underline"
                >
                  {companyConfig.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-white/70 sm:flex-row sm:text-start">
          <p>{copy.rights}</p>
          <p>{copy.photoCredit}</p>
        </Container>
      </div>
    </footer>
  )
}
