import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1100&q=80',
    alt: 'Plateau signature',
    caption: 'Box Sakura',
    span: 'lg:col-span-5 lg:row-span-2 aspect-[4/5]'
  },
  {
    src: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80',
    alt: 'Makis saumon',
    caption: 'Maki Saumon',
    span: 'lg:col-span-4 aspect-[4/3]'
  },
  {
    src: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=900&q=80',
    alt: 'Rolls croustillants',
    caption: 'Crispy Roll',
    span: 'lg:col-span-3 aspect-[3/4]'
  },
  {
    src: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=80',
    alt: 'Dressage zen',
    caption: 'Dressage — No 04',
    span: 'lg:col-span-3 aspect-[3/4]'
  },
  {
    src: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=900&q=80',
    alt: 'Variété sushi',
    caption: 'Sélection',
    span: 'lg:col-span-4 aspect-square'
  },
  {
    src: 'https://images.unsplash.com/photo-1558985212-325a6de0f76c?auto=format&fit=crop&w=900&q=80',
    alt: 'Nigiri fumé',
    caption: 'Smoky Nigiri',
    span: 'lg:col-span-5 aspect-[5/3]'
  }
]

export default function Gallery() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.from('[data-gallery-title] > span', {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-gallery-title]',
          start: 'top 80%'
        }
      })

      // Images clip-path reveal
      const cards = gsap.utils.toArray('[data-gallery-card]')
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            clipPath: 'inset(15% 15% 15% 15%)',
            opacity: 0
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%'
            }
          }
        )

        const img = card.querySelector('img')
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.15 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                end: 'bottom top',
                scrub: 1.2
              }
            }
          )
        }
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="galerie" ref={root} className="relative bg-beige py-24 md:py-40 overflow-hidden">
      <div className="grain-layer" />

      {/* Soft pink glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 85% 30%, rgba(247,222,222,0.4), transparent 70%)'
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end mb-16 md:mb-24">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker mb-8 flex items-center gap-3">
              <span className="inline-block w-10 h-px bg-ink3/40" />
              <span>04 — Galerie</span>
            </p>
            <h2
              data-gallery-title
              className="display text-ink text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.03em]"
            >
              <span className="reveal-line"><span className="inline-block">En</span></span>
              <span className="reveal-line"><span className="italic-serif inline-block pl-[0.3em] md:pl-[0.7em]">images.</span></span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-ink2 leading-relaxed text-pretty max-w-md lg:ml-auto">
              Des moments dressés, des tables d'exception. Retrouvez notre actualité et nos créations signatures sur Instagram.
            </p>
            <a
              href="https://www.instagram.com/dar.sushii/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-ink hover:text-sakura3 transition-colors duration-500 group"
            >
              <span className="kicker">Suivre @dar.sushii</span>
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">↗</span>
            </a>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6">
          {images.map((img, i) => (
            <figure
              key={i}
              data-gallery-card
              className={`group relative overflow-hidden rounded-[3px] bg-beige2 ${img.span || 'aspect-square'}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-[var(--ease-zen)] group-hover:scale-105"
              />

              {/* Hover overlay */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              />

              {/* Caption */}
              <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between text-cream translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[var(--ease-zen)]">
                <span className="kicker !text-cream/80">{img.caption}</span>
                <span className="italic-serif text-xl">0{i + 1}</span>
              </figcaption>

              {/* Soft corner marker */}
              <span className="absolute top-4 left-4 h-1.5 w-1.5 rounded-full bg-cream/40" />
            </figure>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-20 md:mt-28 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-10 border-t border-ink/10">
          <div>
            <p className="kicker mb-3">— Suivez l'atelier</p>
            <h3 className="display italic-serif text-3xl md:text-5xl text-ink tracking-tight">
              Chaque jour, un nouveau dressage.
            </h3>
          </div>
          <a
            href="https://www.instagram.com/dar.sushii/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ink"
          >
            <span>Instagram</span>
            <span className="arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
