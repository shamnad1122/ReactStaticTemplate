import { useLocale } from '@/app/useLocale.ts'
import { PartnerMark } from '@/components/common/PartnerMark.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { PillLink } from '@/components/ui/PillButton.tsx'
import type { Showcase } from '@/content/types.ts'

export function ProductBand({ item }: { item: Showcase }) {
  return (
    <section className="bg-paper py-16">
      <Container className="text-center">
        <h2 className="text-2xl font-semibold text-ink">{item.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-body">{item.text}</p>
        <img
          src={item.image}
          alt={item.imageAlt}
          className="mx-auto mt-8 aspect-[16/9] w-full max-w-3xl rounded-2xl object-cover shadow-sm"
        />
        <div className="mt-8">
          <PillLink to="/products">{item.cta}</PillLink>
        </div>
      </Container>
    </section>
  )
}

export function Partners() {
  const { copy } = useLocale()

  return (
    <section className="bg-white py-16">
      <Container>
        <h2 className="text-center text-2xl font-semibold text-ink">{copy.partnersTitle}</h2>
        <p className="mx-auto mt-4 max-w-4xl text-center text-sm leading-7 text-body">
          {copy.partnersIntro}
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {copy.partners.map((partner) => (
            <article key={partner.id} className="text-center">
              <PartnerMark id={partner.id} />
              <h3 className="mt-3 text-sm font-bold text-ink">{partner.name}</h3>
              <ul className="mt-3 space-y-1 text-sm text-body">
                <li>{partner.place}</li>
                <li>
                  <a
                    href={`tel:${partner.phone.replace(/[^\d+]/g, '')}`}
                    dir="ltr"
                    className="inline-block hover:text-sea"
                  >
                    {partner.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${partner.email}`} dir="ltr" className="inline-block hover:text-sea">
                    {partner.email}
                  </a>
                </li>
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
