import { Link } from 'react-router-dom'
import { useLocale } from '@/app/useLocale.ts'
import { Container } from '@/components/layout/Container.tsx'

function TunaLineArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 150"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Main tuna body outline */}
      <path
        d="M52 78 C95 36, 175 28, 252 48 C288 57, 322 66, 344 74 C320 84, 286 96, 250 104 C172 120, 96 112, 52 78 Z"
        stroke="#C8A96A"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Tail fin */}
      <path
        d="M56 78 L16 38 L34 78 L16 118 Z"
        stroke="#C8A96A"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* First & second dorsal fins */}
      <path
        d="M150 38 C164 14, 184 14, 204 37"
        stroke="#C8A96A"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M126 42 L134 26 L146 39"
        stroke="#C8A96A"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Pectoral & pelvic fins */}
      <path
        d="M222 82 C196 98, 174 108, 152 104 C176 92, 198 84, 222 82 Z"
        stroke="#C8A96A"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M132 107 L122 124 L144 109"
        stroke="#C8A96A"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Finlets */}
      <path
        d="M78 58 L84 52 L90 56 M96 52 L102 46 L108 50 M114 47 L120 41 L126 45"
        stroke="#C8A96A"
        strokeWidth="0.9"
      />
      <path
        d="M78 96 L84 103 L90 98 M96 101 L102 108 L108 104"
        stroke="#C8A96A"
        strokeWidth="0.9"
      />
      {/* Lateral line & gill */}
      <path
        d="M276 58 C264 70, 264 84, 276 94"
        stroke="#C8A96A"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M262 63 C253 72, 253 82, 262 90"
        stroke="#C8A96A"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M72 78 C135 66, 200 66, 260 72"
        stroke="#C8A96A"
        strokeWidth="0.8"
        strokeDasharray="3 3"
        opacity="0.7"
      />
      {/* Eye */}
      <circle cx="305" cy="70" r="4.5" stroke="#C8A96A" strokeWidth="1.1" />
      <circle cx="306" cy="70" r="1.5" fill="#C8A96A" />
    </svg>
  )
}

export function AboutPreview() {
  const { copy } = useLocale()

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-24">
      <img
        src="/images/ocean-bg.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0B1A2A] via-[#0B1A2A]/35 to-[#0B1A2A]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1A2A]/75 via-[#0B1A2A]/30 to-transparent"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Gold Serif Title + Copy */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/80">
            {copy.qualityKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-gold sm:text-4xl">
            {copy.qualityTitle}
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-white/80">
            {copy.aboutParagraphs.slice(0, 3).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition hover:border-gold hover:text-gold-light"
            >
              <span>{copy.readMore}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Right: Capacity Highlights + Etched Tuna Illustration */}
        <div className="flex flex-col items-center justify-center border border-gold/30 bg-[#0B1A2A]/45 p-8 text-center backdrop-blur-xs outline outline-1 outline-gold/15 -outline-offset-[8px] lg:col-span-5">
          <TunaLineArt className="h-28 w-64 opacity-85 sm:h-32 sm:w-72" />
          <ul className="mt-6 grid w-full gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {copy.badges.map((badge) => (
              <li
                key={badge}
                className="border border-gold/30 bg-[#0B1A2A]/60 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
