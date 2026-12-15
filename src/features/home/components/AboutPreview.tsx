import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'

export function AboutPreview() {
  const { copy } = useLocale()

  return (
    <section className="relative overflow-hidden border-y border-line bg-white py-16 sm:py-24">
      <img
        src="/images/ocean-bg.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-15"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/75"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Company Story */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            {copy.qualityKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl">
            {copy.qualityTitle}
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-7 text-muted">
            {copy.aboutParagraphs.slice(0, 3).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal transition hover:text-teal-dark"
            >
              <span>{copy.readMore}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Right: Facility Photo + Capacity Highlights */}
        <div className="space-y-5 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-mist p-2 shadow-xs">
            <img
              src={copy.aboutImage}
              alt={copy.aboutImageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
          </div>

          <div className="rounded-2xl border border-line bg-mist p-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                {copy.aboutKicker}
              </p>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {copy.badges.map((badge) => (
                <li
                  key={badge}
                  className="flex items-start gap-2 rounded-xl border border-line bg-white px-3.5 py-3 text-xs font-semibold text-navy shadow-2xs"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0l-3.25-3.27a1 1 0 1 1 1.42-1.41l2.54 2.55 6.54-6.58a1 1 0 0 1 1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
