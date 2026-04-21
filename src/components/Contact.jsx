import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Contact() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-contact-title] > span', {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.05,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-contact-title]',
          start: 'top 80%'
        }
      })

      gsap.from('[data-contact-anim]', {
        opacity: 0,
        y: 20,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-contact-title]',
          start: 'top 70%'
        }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={root} className="relative bg-beige py-24 md:py-40 overflow-hidden">
      <div className="grain-layer" />

      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(247, 222, 222, 0.5), transparent 70%)'
        }}
      />

      <span
        aria-hidden
        className="absolute font-jp text-sakura2/25 pointer-events-none select-none leading-none"
        style={{ fontSize: 'clamp(18rem, 32vw, 40rem)', right: '-8%', top: '5%' }}
      >
        縁
      </span>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center">
        <p data-contact-anim className="kicker mb-10 flex items-center justify-center gap-4">
          <span className="inline-block w-12 h-px bg-ink3/40" />
          <span>07 — Contact</span>
          <span className="inline-block w-12 h-px bg-ink3/40" />
        </p>

        <h2
          data-contact-title
          className="display text-ink text-[clamp(2.8rem,10vw,9rem)] leading-[0.9] tracking-[-0.03em]"
        >
          <span className="reveal-line"><span className="inline-block">Restons</span></span>
          <span className="reveal-line"><span className="italic-serif inline-block">en contact.</span></span>
        </h2>

        <p data-contact-anim className="mt-10 max-w-lg mx-auto text-ink2 leading-relaxed text-pretty">
          Toutes les réservations se font par message direct sur Instagram ou TikTok. Réponse rapide — sous 24h.
        </p>

        {/* Social buttons */}
        <div data-contact-anim className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://www.instagram.com/dar.sushii/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full sm:w-auto flex items-center gap-4 pl-6 pr-8 py-5 rounded-full bg-ink text-cream transition-all duration-700 ease-[var(--ease-zen)] hover:bg-sakura3 hover:-translate-y-0.5 overflow-hidden"
          >
            <span className="flex items-center justify-center h-10 w-10 rounded-full bg-cream/10">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="0.8" fill="currentColor" />
              </svg>
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="kicker !text-cream/60">Instagram</span>
              <span className="italic-serif text-lg">@dar.sushii</span>
            </span>
            <span className="ml-4 transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </a>

          <a
            href="https://www.tiktok.com/@dar.sushii"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full sm:w-auto flex items-center gap-4 pl-6 pr-8 py-5 rounded-full border border-ink/20 text-ink transition-all duration-700 ease-[var(--ease-zen)] hover:bg-ink hover:text-cream hover:-translate-y-0.5"
          >
            <span className="flex items-center justify-center h-10 w-10 rounded-full border border-ink/20 group-hover:border-cream/20 transition-colors duration-500">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M15 3v10.5a4 4 0 1 1-4-4" />
                <path d="M15 3c.5 3 3 5 5.5 5.5" />
              </svg>
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="kicker">TikTok</span>
              <span className="italic-serif text-lg">@dar.sushii</span>
            </span>
            <span className="ml-4 transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </a>
        </div>

        {/* Direct message card */}
        <div data-contact-anim className="mt-20 max-w-2xl mx-auto">
          <div className="glass rounded-[4px] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 text-left">
            <span className="font-jp text-5xl text-sakura3 leading-none">縁</span>
            <div className="flex-1">
              <p className="kicker mb-2">Réservation directe</p>
              <p className="text-ink2 leading-relaxed">
                Pour réserver votre événement, contactez-nous par DM. Nous vous répondrons avec une proposition sur mesure et la disponibilité de nos équipes.
              </p>
            </div>
            <a
              href="https://www.instagram.com/direct/new/?username=dar.sushii"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink shrink-0"
            >
              <span>Envoyer un message</span>
              <span className="arrow">→</span>
            </a>
          </div>
        </div>

        {/* Marquee */}
        <div data-contact-anim className="mt-24 overflow-hidden border-y border-ink/10 py-6">
          <div className="flex gap-16 animate-marquee whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-16 shrink-0">
                <span className="italic-serif text-3xl md:text-5xl text-ink">Mariages</span>
                <span className="font-jp text-xl text-sakura3">桜</span>
                <span className="italic-serif text-3xl md:text-5xl text-ink">Réceptions</span>
                <span className="font-jp text-xl text-sakura3">寿</span>
                <span className="italic-serif text-3xl md:text-5xl text-ink">Events</span>
                <span className="font-jp text-xl text-sakura3">司</span>
                <span className="italic-serif text-3xl md:text-5xl text-ink">Grand Est</span>
                <span className="font-jp text-xl text-sakura3">宴</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
