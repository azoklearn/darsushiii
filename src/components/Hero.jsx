import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Delay slightly beyond loader
      const tl = gsap.timeline({ delay: 2.4, defaults: { ease: 'expo.out' } })

      tl.from('[data-hero-kicker]', { opacity: 0, y: 16, duration: 0.9 })
        .from(
          '[data-hero-word]',
          {
            yPercent: 110,
            duration: 1.4,
            stagger: 0.08,
            ease: 'expo.out'
          },
          '-=0.6'
        )
        .from(
          '[data-hero-sub]',
          { opacity: 0, y: 20, duration: 0.9, stagger: 0.08 },
          '-=0.9'
        )
        .from(
          '[data-hero-cta]',
          { opacity: 0, y: 16, duration: 0.8, stagger: 0.1 },
          '-=0.7'
        )
        .from(
          '[data-hero-image]',
          { opacity: 0, scale: 1.06, filter: 'blur(18px)', duration: 1.6, ease: 'power3.out' },
          '-=1.4'
        )
        .from(
          '[data-hero-meta]',
          { opacity: 0, y: 12, duration: 0.8, stagger: 0.1 },
          '-=0.6'
        )
        .from(
          '[data-hero-kanji]',
          { opacity: 0, scale: 0.85, duration: 1.8, ease: 'power3.out' },
          0.3
        )

      // Subtle parallax on image
      gsap.to('[data-hero-image-inner]', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2
        }
      })

      // Fade overlay on scroll
      gsap.to('[data-hero-content]', {
        opacity: 0.2,
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom 30%',
          scrub: 1.2
        }
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const scrollToMenu = (e) => {
    e.preventDefault()
    document.querySelector('#carte')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      ref={root}
      className="relative min-h-[100svh] pt-28 md:pt-32 pb-16 overflow-hidden"
    >
      {/* Atmosphere layers */}
      <div className="grain-layer" />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 20% 20%, rgba(247, 222, 222, 0.4), transparent 60%), radial-gradient(ellipse 50% 40% at 85% 80%, rgba(237, 230, 220, 0.7), transparent 60%)'
        }}
      />

      {/* Giant kanji watermark */}
      <span
        data-hero-kanji
        aria-hidden
        className="absolute font-jp text-sakura2/30 pointer-events-none select-none leading-none"
        style={{
          fontSize: 'clamp(20rem, 38vw, 46rem)',
          top: '-4%',
          right: '-8%',
          fontWeight: 300,
          letterSpacing: '-0.05em'
        }}
      >
        寿司
      </span>

      {/* Top meta bar */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 flex justify-between items-center text-ink3">
        <span data-hero-meta className="kicker">— Atelier · Traiteur</span>
        <span data-hero-meta className="kicker hidden md:inline">EST. Grand Est · 24</span>
      </div>

      {/* Main content */}
      <div
        data-hero-content
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 mt-10 md:mt-16 grid grid-cols-12 gap-6 md:gap-10 items-start"
      >
        {/* Typography column */}
        <div className="col-span-12 lg:col-span-7 relative">
          <p data-hero-kicker className="kicker mb-8 md:mb-12 flex items-center gap-3">
            <span className="inline-block w-10 h-px bg-ink3/40" />
            <span>Dar Sushii — 01</span>
          </p>

          <h1 className="display text-ink text-[clamp(3.5rem,11vw,10rem)] leading-[0.88] tracking-[-0.03em]">
            <span className="reveal-line"><span data-hero-word className="inline-block">L'art</span></span>
            <span className="reveal-line"><span data-hero-word className="italic-serif text-ink pl-[0.25em] md:pl-[1em] inline-block">du sushi.</span></span>
          </h1>

          <div className="mt-10 md:mt-14 max-w-xl">
            <p data-hero-sub className="text-ink2 text-base md:text-lg leading-relaxed text-pretty">
              Une maison discrète qui fait du sushi un événement.
              Bouchées dressées main, poissons triés, riz vinaigré selon l'heure.
            </p>
            <p data-hero-sub className="mt-4 kicker text-ink2">
              Mariages · Réceptions · Events
            </p>
          </div>

          <div className="mt-10 md:mt-14 flex flex-wrap items-center gap-3 md:gap-4">
            <a
              data-hero-cta
              href="#carte"
              onClick={scrollToMenu}
              className="btn-ink"
            >
              <span>Découvrir le menu</span>
              <span className="arrow">↓</span>
            </a>
            <a
              data-hero-cta
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-ghost"
            >
              <span>Commander</span>
            </a>
          </div>
        </div>

        {/* Image column */}
        <figure
          data-hero-image
          className="col-span-12 lg:col-span-5 relative mt-12 lg:mt-0 lg:-mr-6 xl:-mr-12"
        >
          <div
            data-hero-image-inner
            className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-beige2 will-change-transform"
          >
            <img
              src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80"
              alt="Plateau de sushi signature Dar Sushii"
              loading="eager"
              className="absolute inset-0 w-full h-[112%] object-cover -top-[6%]"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            {/* Soft pink tint overlay */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(160deg, rgba(247, 222, 222, 0.18) 0%, rgba(17, 17, 17, 0.1) 100%)'
              }}
            />
            {/* Overlay frame caption */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-cream mix-blend-difference">
              <span className="kicker !text-cream">N°01 / Signature</span>
              <span className="italic-serif text-sm !text-cream">Box Sakura</span>
            </div>
          </div>
          <figcaption className="mt-4 flex items-center justify-between text-ink3 text-xs">
            <span className="kicker">Sélection printanière</span>
            <span className="font-jp">桜</span>
          </figcaption>
        </figure>
      </div>

      {/* Bottom cue */}
      <div className="absolute bottom-6 inset-x-0 z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between text-ink3">
        <span data-hero-meta className="kicker hidden md:inline-flex items-center gap-3">
          <span className="inline-block w-10 h-px bg-ink3/40" />
          Bouchées dès 8€
        </span>

        <a
          data-hero-meta
          href="#histoire"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#histoire')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="group flex items-center gap-3 kicker hover:text-ink transition-colors duration-500"
        >
          <span>Défiler</span>
          <span className="relative block w-px h-10 bg-ink3/30 overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-4 bg-ink animate-[scrollCue_2s_ease-in-out_infinite]" />
          </span>
        </a>

        <span data-hero-meta className="kicker hidden md:inline">Blénod-les-PAM</span>
      </div>

      <style>{`
        @keyframes scrollCue {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(150%); }
          100% { transform: translateY(150%); }
        }
      `}</style>
    </section>
  )
}
