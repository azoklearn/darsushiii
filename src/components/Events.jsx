import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const cards = [
  {
    num: '01',
    kanji: '婚',
    title: 'Mariages',
    subtitle: "Le jour d'une vie",
    body:
      "Un plateau d'exception pour ouvrir la fête, des pièces dressées en continu pour vos invités. Plateaux jusqu'à 300 couverts.",
    details: ['Plateau XL', 'Service continu', 'Devis sur mesure']
  },
  {
    num: '02',
    kanji: '宴',
    title: 'Réceptions',
    subtitle: 'Soirées privées',
    body:
      "Une table signée, un atelier sushi live ou une box dressée pour vos invités. Tout est pensé pour s'accorder à votre scénographie.",
    details: ['Atelier live', 'Box signature', 'Mise en scène']
  },
  {
    num: '03',
    kanji: '祭',
    title: 'Events',
    subtitle: "Entreprises & lancements",
    body:
      "Cocktails pro, inaugurations, lancements produits — Dar Sushii se déplace dans tout le Grand Est avec son équipe.",
    details: ['Cocktail dînatoire', 'Sur-mesure', 'Grand Est']
  }
]

export default function Events() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-event-title] > span', {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-event-title]',
          start: 'top 80%'
        }
      })

      gsap.from('[data-event-card]', {
        opacity: 0,
        y: 40,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-events-grid]',
          start: 'top 80%'
        }
      })

      gsap.from('[data-event-outro]', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-event-outro]',
          start: 'top 85%'
        }
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="events" ref={root} className="relative bg-ink text-cream py-24 md:py-40 overflow-hidden">
      {/* Deep atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 20% 20%, rgba(247, 222, 222, 0.1), transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(201, 165, 107, 0.08), transparent 70%)'
        }}
      />

      <span
        aria-hidden
        className="absolute font-jp text-cream/[0.04] pointer-events-none select-none leading-none"
        style={{ fontSize: 'clamp(20rem, 38vw, 48rem)', right: '-10%', bottom: '-10%' }}
      >
        宴
      </span>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end mb-16 md:mb-24">
          <div className="col-span-12 lg:col-span-8">
            <p className="kicker !text-cream/60 mb-8 flex items-center gap-3">
              <span className="inline-block w-10 h-px bg-cream/30" />
              <span>05 — Événementiel</span>
            </p>
            <h2
              data-event-title
              className="display text-cream text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.03em]"
            >
              <span className="reveal-line"><span className="inline-block">Des soirées</span></span>
              <span className="reveal-line"><span className="italic-serif inline-block pl-[0.3em] md:pl-[1em] text-sakura2">d'exception.</span></span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p className="text-cream/70 leading-relaxed text-pretty">
              Mariages, réceptions privées, événements d'entreprise — nous composons des expériences sushi à votre image, jusqu'à 300 convives.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div
          data-events-grid
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cream/10"
        >
          {cards.map((c) => (
            <article
              key={c.num}
              data-event-card
              className="group bg-ink p-8 md:p-12 flex flex-col gap-8 transition-all duration-700 ease-[var(--ease-zen)] hover:bg-ink2 cursor-default"
            >
              <header className="flex items-start justify-between">
                <span className="italic-serif text-5xl md:text-6xl text-sakura2 leading-none">
                  {c.num}
                </span>
                <span
                  aria-hidden
                  className="font-jp text-4xl md:text-5xl text-cream/30 leading-none transition-all duration-700 group-hover:text-sakura2/70"
                >
                  {c.kanji}
                </span>
              </header>

              <div>
                <h3 className="display text-cream text-3xl md:text-4xl tracking-tight leading-[1.05]">
                  {c.title}
                </h3>
                <p className="italic-serif text-sakura2/80 mt-1 text-lg">
                  {c.subtitle}
                </p>
              </div>

              <p className="text-cream/70 text-sm md:text-base leading-relaxed">
                {c.body}
              </p>

              <ul className="mt-auto flex flex-col gap-2 pt-6 border-t border-cream/10">
                {c.details.map((d) => (
                  <li
                    key={d}
                    className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-cream/60"
                  >
                    <span>{d}</span>
                    <span aria-hidden className="italic-serif text-sakura2/70">✣</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Outro CTA */}
        <div
          data-event-outro
          className="mt-20 md:mt-28 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pt-10 border-t border-cream/10"
        >
          <div className="max-w-xl">
            <p className="kicker !text-cream/60 mb-4">— Préparons votre événement</p>
            <h3 className="display italic-serif text-3xl md:text-5xl text-cream tracking-tight leading-tight">
              Parlons de votre table.
            </h3>
          </div>
          <a
            href="#reservation"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-cream"
          >
            <span>Demander un devis</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
