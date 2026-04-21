import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { href: '#histoire', label: 'Histoire' },
  { href: '#carte',    label: 'La Carte' },
  { href: '#galerie',  label: 'Galerie' },
  { href: '#events',   label: 'Événements' },
  { href: '#contact',  label: 'Contact' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 inset-x-0 z-[90] transition-all duration-700 ease-[var(--ease-zen)] ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div
          className={`mx-4 md:mx-6 transition-all duration-700 ease-[var(--ease-zen)] ${
            scrolled
              ? 'glass rounded-full px-4 md:px-6 py-2'
              : 'px-2 md:px-4'
          }`}
        >
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#top"
              onClick={(e) => handleNav(e, '#top')}
              className="flex items-center gap-3 group"
            >
              <img
                src="/dar.png"
                alt="Dar Sushii"
                className="h-10 w-10 md:h-11 md:w-11 object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[10px] uppercase tracking-[0.35em] font-medium">Dar Sushii</span>
                <span className="text-[8px] uppercase tracking-[0.4em] text-ink3 mt-[2px]">Traiteur</span>
              </span>
            </a>

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-center gap-10">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleNav(e, l.href)}
                    className="relative text-[11px] uppercase tracking-[0.25em] font-medium text-ink/80 hover:text-ink transition-colors duration-500 group"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink group-hover:w-full transition-all duration-700 ease-[var(--ease-zen)]" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Right cluster */}
            <div className="flex items-center gap-2 md:gap-3">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full bg-ink text-cream hover:bg-sakura3 transition-all duration-500 ease-[var(--ease-zen)] text-[10px] uppercase tracking-[0.28em] font-medium"
              >
                <span>Commander</span>
                <span>→</span>
              </a>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Ouvrir le menu"
                className="lg:hidden h-10 w-10 flex items-center justify-center rounded-full border border-ink/15 hover:border-ink transition-colors"
              >
                <span className="sr-only">Menu</span>
                <div className="flex flex-col gap-1.5">
                  <span className="block w-4 h-px bg-ink" />
                  <span className="block w-4 h-px bg-ink" />
                </div>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[95] lg:hidden transition-all duration-700 ease-[var(--ease-zen)] ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-cream">
          <div className="grain-layer" />
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 80% 20%, rgba(247,222,222,0.5), transparent 60%)' }}
          />

          <div className="relative h-full flex flex-col pt-24 px-8 pb-12">
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
              className="absolute top-6 right-6 h-10 w-10 flex items-center justify-center rounded-full border border-ink/15"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>

            <ul className="flex-1 flex flex-col justify-center gap-8">
              {navLinks.map((l, i) => (
                <li
                  key={l.href}
                  style={{
                    transform: mobileOpen ? 'translateY(0)' : 'translateY(30px)',
                    opacity: mobileOpen ? 1 : 0,
                    transition: `all 0.7s var(--ease-zen) ${i * 0.08 + 0.15}s`
                  }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => handleNav(e, l.href)}
                    className="block display text-5xl md:text-6xl text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between text-ink3">
              <span className="kicker">Dar Sushii · Grand Est</span>
              <span className="font-jp text-lg">寿司</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
