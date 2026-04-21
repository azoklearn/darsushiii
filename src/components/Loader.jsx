import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Loader() {
  const rootRef = useRef(null)
  const monoRef = useRef(null)
  const lineRef = useRef(null)
  const textRef = useRef(null)
  const subRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.set([monoRef.current, textRef.current, subRef.current], { opacity: 0 })
        .set(lineRef.current, { scaleX: 0, transformOrigin: '50% 50%' })

      tl.to(monoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'expo.out'
      })
        .to(
          lineRef.current,
          { scaleX: 1, duration: 1.4, ease: 'expo.inOut' },
          '-=0.5'
        )
        .to(
          textRef.current,
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          '-=0.8'
        )
        .to(
          subRef.current,
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
          '-=0.6'
        )
        .to(
          progressRef.current,
          { scaleX: 1, duration: 1.5, ease: 'power2.inOut' },
          0
        )

      // Exit animation
      const exitTl = gsap.timeline({ delay: 2.1, paused: true })
      exitTl
        .to([textRef.current, subRef.current, monoRef.current], {
          opacity: 0,
          y: -10,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power2.in'
        })
        .to(
          rootRef.current,
          {
            opacity: 0,
            filter: 'blur(20px)',
            duration: 0.9,
            ease: 'power2.inOut'
          },
          '-=0.3'
        )
      exitTl.play()
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] bg-cream flex items-center justify-center overflow-hidden"
    >
      <div className="grain-layer" />

      {/* Soft sakura glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 45%, rgba(247, 222, 222, 0.55), transparent 70%)'
        }}
      />

      <div className="relative text-center px-6">
        {/* Monogram mark */}
        <div
          ref={monoRef}
          className="mx-auto mb-8 h-20 w-20 md:h-24 md:w-24 flex items-center justify-center"
          style={{ transform: 'translateY(8px)' }}
        >
          <img
            src="/dar.png"
            alt="Dar Sushii"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Name */}
        <h1
          ref={textRef}
          className="display text-ink text-4xl md:text-5xl tracking-[0.3em] uppercase"
          style={{ transform: 'translateY(12px)' }}
        >
          Dar Sushii
        </h1>

        {/* Line */}
        <div className="mt-6 mx-auto w-24">
          <span ref={lineRef} className="block h-px bg-ink/30" />
        </div>

        {/* Japanese accent */}
        <p
          ref={subRef}
          className="mt-6 font-jp text-ink/60 text-sm tracking-[0.4em]"
          style={{ transform: 'translateY(8px)' }}
        >
          寿司
        </p>

        {/* Progress bar at bottom */}
        <div className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-52">
          <div className="h-px bg-ink/10 w-full relative overflow-hidden">
            <span
              ref={progressRef}
              className="absolute inset-0 bg-ink origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <p className="mt-3 kicker text-center">Préparation des bouchées</p>
        </div>
      </div>
    </div>
  )
}
