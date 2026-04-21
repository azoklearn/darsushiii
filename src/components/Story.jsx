import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Story() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pinned scrollytelling
      const quoteWords = gsap.utils.toArray('[data-quote-word]')

      gsap.set(quoteWords, { opacity: 0.12 })

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: '+=160%',
        pin: '[data-story-stage]',
        scrub: 1.2,
        animation: gsap.to(quoteWords, {
          opacity: 1,
          stagger: { each: 0.15, from: 'start' },
          ease: 'power1.inOut'
        })
      })

      // Parallax images
      gsap.utils.toArray('[data-story-img]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: i % 2 === 0 ? 15 : -10, opacity: 0 },
          {
            yPercent: i % 2 === 0 ? -10 : 8,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2
            }
          }
        )
      })

      // Principles reveal
      gsap.from('[data-principle]', {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-principles-grid]',
          start: 'top 75%'
        }
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const quote = "Chaque pièce est une œuvre. Chaque bouchée, une expérience."
  const words = quote.split(' ')

  return (
    <section id="histoire" ref={root} className="relative">
      {/* ——— Pinned quote stage ——— */}
      <div
        data-story-stage
        className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #faf8f5 0%, #f5f1eb 50%, #f7dede 100%)'
        }}
      >
        <div className="grain-layer" />

        {/* Floating decorative shapes */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 40% 30% at 15% 80%, rgba(247, 222, 222, 0.6), transparent 70%), radial-gradient(ellipse 35% 25% at 85% 20%, rgba(201, 165, 107, 0.14), transparent 70%)'
          }}
        />

        {/* Kanji soft echo */}
        <span
          aria-hidden
          className="absolute font-jp text-sakura2/15 pointer-events-none select-none leading-none"
          style={{ fontSize: 'clamp(14rem, 24vw, 28rem)', right: '-4%', top: '5%' }}
        >
          桜
        </span>

        <div className="relative max-w-6xl mx-auto px-6 md:px-10 lg:px-16 text-center">
          <p className="kicker mb-8 flex items-center justify-center gap-4">
            <span className="inline-block w-12 h-px bg-ink3/40" />
            <span>02 — Histoire</span>
            <span className="inline-block w-12 h-px bg-ink3/40" />
          </p>

          <blockquote className="display text-ink text-[clamp(2.2rem,6.5vw,6rem)] leading-[1.05] tracking-[-0.02em] text-balance">
            {words.map((word, i) => (
              <span key={i} className="inline-block mr-[0.25em]">
                {word.split('').map((ch, j) => (
                  <span
                    key={j}
                    data-quote-word
                    className={`inline-block ${i === 2 || i === 5 ? 'italic-serif' : ''}`}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </blockquote>

          <p className="mt-12 kicker text-ink3">— Dar Sushii · L'Atelier</p>
        </div>
      </div>

      {/* ——— Story prose + image layers ——— */}
      <div className="relative bg-cream py-24 md:py-40 overflow-hidden">
        <div className="grain-layer" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-12 gap-6 md:gap-10">
            {/* Left: label + heading */}
            <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-32 self-start">
              <p className="kicker mb-6">— Notre approche</p>
              <h2 className="display text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] tracking-[-0.02em]">
                Un artisanat
                <br />
                <span className="italic-serif">sensible.</span>
              </h2>

              <p className="mt-8 text-ink2 leading-relaxed max-w-md">
                Dar Sushii prolonge la tradition japonaise dans un écrin contemporain. Chaque service est pensé comme un moment suspendu — une bouchée, un silence, un éclat.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <span className="font-jp text-3xl text-sakura3">寿司</span>
                <span className="rule w-16" />
                <span className="kicker">Depuis le Grand Est</span>
              </div>
            </div>

            {/* Right: image collage */}
            <div className="col-span-12 lg:col-span-7 relative">
              <div className="grid grid-cols-12 gap-4 md:gap-6">
                <figure
                  data-story-img
                  className="col-span-7 aspect-[4/5] overflow-hidden rounded-[3px] bg-beige2 will-change-transform"
                >
                  <img
                    src="https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=80"
                    alt="Dressage minimaliste de sushi"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </figure>
                <figure
                  data-story-img
                  className="col-span-5 aspect-[3/4] overflow-hidden rounded-[3px] bg-beige2 mt-16 md:mt-24 will-change-transform"
                >
                  <img
                    src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80"
                    alt="Rolls signature"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </figure>
              </div>

              <p className="mt-6 kicker flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-ink3/40" />
                No 02 · Atelier — Printemps
              </p>
            </div>
          </div>

          {/* Principles row */}
          <div
            data-principles-grid
            className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/10 border-y border-ink/10"
          >
            {[
              {
                num: '01',
                title: 'Poissons sélectionnés',
                body: "Saumon norvégien label supérieur, thon rouge, crevette sauvage. Livraison matinale."
              },
              {
                num: '02',
                title: 'Riz vinaigré à l\'instant',
                body: "Cuit par fournées, vinaigré juste avant service pour une bouchée toujours tiède et parfumée."
              },
              {
                num: '03',
                title: 'Dressage signature',
                body: "Des compositions pensées plat par plat. Un soin tout particulier porté à l'assiette événementielle."
              }
            ].map((p) => (
              <div
                key={p.num}
                data-principle
                className="bg-cream p-8 md:p-12 flex flex-col gap-6"
              >
                <span className="italic-serif text-4xl md:text-5xl text-sakura3">{p.num}</span>
                <h3 className="display text-ink text-2xl md:text-3xl leading-tight tracking-tight">
                  {p.title}
                </h3>
                <p className="text-ink2 text-sm md:text-base leading-relaxed mt-auto">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
