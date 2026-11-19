import { useLocale } from '@/app/useLocale.ts'
import { PillLink } from '@/components/ui/PillButton.tsx'

const icons = {
  mission: (
    <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16" fill="none" stroke="white" strokeWidth="2.4" aria-hidden="true">
      <circle cx="32" cy="32" r="18" />
      <circle cx="32" cy="32" r="8" />
      <path d="M32 8v8M32 48v8M8 32h8M48 32h8" />
    </svg>
  ),
  vision: (
    <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16" fill="none" stroke="white" strokeWidth="2.4" aria-hidden="true">
      <path d="M6 32s10-14 26-14 26 14 26 14-10 14-26 14S6 32 6 32z" />
      <circle cx="32" cy="32" r="7" />
    </svg>
  ),
  values: (
    <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16" fill="none" stroke="white" strokeWidth="2.4" aria-hidden="true">
      <path d="M32 8l8 16 18 2-13 12 4 18-17-10-17 10 4-18L6 26l18-2z" />
    </svg>
  ),
}

export function AboutPreview() {
  const { copy } = useLocale()

  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-lg pb-16">
          <img
            src={copy.aboutImage}
            alt={copy.aboutImageAlt}
            className="h-[320px] w-full rounded-[2rem] object-cover shadow-lg ring-8 ring-white sm:h-[380px]"
          />
          <img
            src={copy.aboutInset}
            alt={copy.aboutInsetAlt}
            className="absolute bottom-0 end-2 h-40 w-40 rounded-full object-cover shadow-lg ring-8 ring-white sm:h-48 sm:w-48"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold text-sea">{copy.aboutTitle}</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-7 text-body">
            {copy.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <PillLink to="/about">{copy.readMore}</PillLink>
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {copy.badges.map((badge) => (
              <li
                key={badge}
                className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#d4a017] bg-[#fff8e8] px-2 text-center text-[10px] font-bold uppercase leading-tight text-[#8a5a00]"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ValueCards() {
  const { copy } = useLocale()

  return (
    <section className="bg-white pb-16">
      <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-3">
        {copy.values.map((value) => (
          <article key={value.id} className="bg-foam px-6 py-10 text-center text-white">
            {icons[value.id]}
            <h2 className="mt-4 text-xl font-semibold">{value.title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/95">{value.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
