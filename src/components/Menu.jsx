import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { menuItems, categories } from '../data/menu.js'

export default function Menu() {
  const [active, setActive] = useState('all')
  const root = useRef(null)
  const gridRef = useRef(null)

  const items = useMemo(
    () => (active === 'all' ? menuItems : menuItems.filter((i) => i.category === active)),
    [active]
  )

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-menu-title] > span', {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.05,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-menu-title]',
          start: 'top 80%'
        }
      })

      gsap.from('[data-menu-intro]', {
        opacity: 0,
        y: 20,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-menu-intro]',
          start: 'top 85%'
        }
      })

      gsap.from('[data-menu-tabs]', {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-menu-tabs]',
          start: 'top 85%'
        }
      })
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('[data-menu-card]')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%'
        }
      }
    )
    ScrollTrigger.refresh()
  }, [active])

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="carte" ref={root} className="relative bg-cream py-24 md:py-40 overflow-hidden">
      <div className="grain-layer" />

      {/* Kanji background */}
      <span
        aria-hidden
        className="absolute font-jp text-ink/[0.025] pointer-events-none select-none leading-none"
        style={{ fontSize: 'clamp(18rem, 30vw, 40rem)', left: '-5%', top: '10%' }}
      >
        献
      </span>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end mb-16 md:mb-24">
          <div className="col-span-12 lg:col-span-8">
            <p className="kicker mb-8 flex items-center gap-3">
              <span className="inline-block w-10 h-px bg-ink3/40" />
              <span>03 — La Carte</span>
            </p>
            <h2
              data-menu-title
              className="display text-ink text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.03em]"
            >
              <span className="reveal-line"><span className="inline-block">La</span></span>
              <span className="reveal-line"><span className="italic-serif inline-block pl-[0.3em] md:pl-[1em]">Carte.</span></span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p data-menu-intro className="text-ink2 leading-relaxed text-pretty">
              Des bouchées conçues pour l'instant, des classiques maîtrisés, des créations signatures.
              Tout est préparé à la commande — à partir de 8 € la boîte.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div data-menu-tabs className="flex items-center gap-2 md:gap-3 mb-14 md:mb-20 overflow-x-auto no-scrollbar -mx-2 px-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`relative shrink-0 px-5 md:px-6 py-2.5 rounded-full text-[11px] uppercase tracking-[0.22em] font-medium transition-all duration-500 ease-[var(--ease-zen)] border ${
                active === c.id
                  ? 'bg-ink text-cream border-ink'
                  : 'bg-transparent text-ink border-ink/15 hover:border-ink/40'
              }`}
            >
              <span>{c.label}</span>
              {c.count != null && active === c.id && (
                <span className="ml-2 text-sakura2/90">{c.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/[0.07]">
          {items.map((item, idx) => (
            <article
              key={item.id}
              data-menu-card
              className={`lift-card group relative flex flex-col bg-cream hover:bg-beige/60 transition-colors duration-700 ease-[var(--ease-zen)] p-8 md:p-10 ${
                item.featured ? 'md:col-span-2 lg:col-span-1 md:bg-ink md:text-cream md:hover:bg-ink2' : ''
              }`}
              style={
                item.featured
                  ? {
                      backgroundImage:
                        'radial-gradient(ellipse 100% 60% at 100% 0%, rgba(247,222,222,0.15), transparent 70%)'
                    }
                  : {}
              }
            >
              {/* Image */}
              {item.image && (
                <figure
                  className={`relative mb-8 overflow-hidden rounded-[2px] aspect-[4/3] ${
                    item.featured ? 'bg-ink2/40' : 'bg-beige/60'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.subtitle || ''}`.trim()}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-zen)] group-hover:scale-[1.04]"
                    onError={(e) => {
                      e.currentTarget.parentElement.style.display = 'none'
                    }}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(17,17,17,0) 55%, rgba(17,17,17,0.2) 100%)'
                    }}
                  />
                </figure>
              )}

              {/* Top row */}
              <header className="flex items-start justify-between gap-4 mb-8">
                <span
                  className={`italic-serif text-4xl md:text-5xl leading-none ${
                    item.featured ? 'text-sakura2' : 'text-sakura3'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {item.badge && (
                  <span
                    className={`text-[9px] uppercase tracking-[0.3em] px-2.5 py-1 rounded-full border ${
                      item.featured
                        ? 'border-sakura2/50 text-sakura2'
                        : 'border-ink/15 text-ink3'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </header>

              {/* Body */}
              <div className="flex-1 flex flex-col">
                <h3
                  className={`font-display text-2xl md:text-3xl tracking-tight leading-tight ${
                    item.featured ? 'text-cream md:text-cream' : 'text-ink'
                  }`}
                >
                  {item.name}
                </h3>
                {item.subtitle && (
                  <p
                    className={`italic-serif text-lg mt-1 ${
                      item.featured ? 'text-sakura2/90' : 'text-ink3'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                )}
                <p
                  className={`mt-6 text-sm leading-relaxed ${
                    item.featured ? 'text-cream/80' : 'text-ink3'
                  }`}
                >
                  {item.description}
                </p>

                {/* Meta row */}
                <div
                  className={`mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] ${
                    item.featured ? 'text-cream/60' : 'text-ink3'
                  }`}
                >
                  <span>{item.pieces} {item.pieces > 1 ? 'pièces' : 'pièce'}</span>
                  <span className="inline-block w-8 h-px bg-current opacity-40" />
                  <span>{item.category === 'box' ? 'Signature' : 'Fait main'}</span>
                </div>
              </div>

              {/* Footer : price + action */}
              <footer
                className={`mt-10 pt-6 border-t flex items-end justify-between ${
                  item.featured ? 'border-cream/15' : 'border-ink/10'
                }`}
              >
                <div>
                  <p className={`kicker ${item.featured ? 'text-cream/60' : 'text-ink3'}`}>
                    À partir de
                  </p>
                  <p
                    className={`display text-4xl md:text-5xl mt-1 leading-none tracking-tight ${
                      item.featured ? 'text-cream' : 'text-ink'
                    }`}
                  >
                    {item.price}
                    <span className="italic-serif text-2xl ml-0.5">€</span>
                  </p>
                </div>

                <button
                  onClick={scrollToContact}
                  aria-label={`Commander ${item.name}`}
                  className={`group/btn relative h-12 w-12 rounded-full flex items-center justify-center transition-all duration-500 ease-[var(--ease-zen)] ${
                    item.featured
                      ? 'bg-cream text-ink hover:bg-sakura'
                      : 'bg-ink text-cream hover:bg-sakura3'
                  }`}
                >
                  <span className="block transition-transform duration-500 ease-[var(--ease-zen)] group-hover/btn:translate-x-0.5">
                    →
                  </span>
                </button>
              </footer>

              {/* Subtle corner accent */}
              <span
                aria-hidden
                className={`absolute top-0 right-0 w-px h-8 ${
                  item.featured ? 'bg-sakura2/40' : 'bg-sakura3/30'
                } opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              />
              <span
                aria-hidden
                className={`absolute top-0 right-0 w-8 h-px ${
                  item.featured ? 'bg-sakura2/40' : 'bg-sakura3/30'
                } opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              />
            </article>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-ink3 text-sm">
          <p className="flex items-start gap-3">
            <span className="italic-serif text-sakura3 text-2xl leading-none">※</span>
            <span>Tous nos sushis sont préparés 24h à l'avance pour votre commande.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="italic-serif text-sakura3 text-2xl leading-none">※</span>
            <span>Accompagnés de sauce soja, wasabi et gingembre mariné.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="italic-serif text-sakura3 text-2xl leading-none">※</span>
            <span>Menus événementiels personnalisés sur demande — devis sous 24h.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
