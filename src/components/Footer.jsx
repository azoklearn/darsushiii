export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-cream pt-16 md:pt-24 pb-10 overflow-hidden">
      <div className="grain-layer" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Giant word-mark */}
        <div className="relative mb-16 md:mb-24 overflow-hidden">
          <h2 className="display text-ink text-[clamp(4rem,20vw,20rem)] leading-[0.85] tracking-[-0.05em] text-center">
            <span className="italic-serif text-sakura3">Dar</span> Sushii
          </h2>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 pb-12 border-b border-ink/10">
          <div className="col-span-2 md:col-span-4">
            <p className="kicker mb-4">— Atelier</p>
            <p className="text-ink2 leading-relaxed">
              Traiteur sushi événementiel.
              <br />
              Bouchées d'exception pour vos événements privés et professionnels.
            </p>
            <p className="mt-6 font-jp text-2xl text-sakura3">寿司</p>
          </div>

          <div className="col-span-1 md:col-span-2">
            <p className="kicker mb-4">— Navigation</p>
            <ul className="space-y-2 text-sm text-ink2">
              <li><a href="#histoire" className="hover:text-ink transition">Histoire</a></li>
              <li><a href="#carte" className="hover:text-ink transition">La Carte</a></li>
              <li><a href="#galerie" className="hover:text-ink transition">Galerie</a></li>
              <li><a href="#events" className="hover:text-ink transition">Événements</a></li>
              <li><a href="#reservation" className="hover:text-ink transition">Réservation</a></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <p className="kicker mb-4">— Localisation</p>
            <ul className="space-y-2 text-sm text-ink2">
              <li>Blénod-les-PAM</li>
              <li>Grand Est · 54</li>
              <li className="pt-2 italic-serif text-sakura3">Déplacements sur demande</li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="kicker mb-4">— Social</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/dar.sushii/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between text-sm text-ink2 hover:text-ink transition-colors border-b border-ink/10 pb-2"
              >
                <span className="inline-flex items-center gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="0.8" fill="currentColor" />
                  </svg>
                  Instagram
                </span>
                <span className="italic-serif text-sakura3 group-hover:translate-x-1 transition-transform duration-500">↗</span>
              </a>
              <a
                href="https://www.tiktok.com/@dar.sushii"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between text-sm text-ink2 hover:text-ink transition-colors border-b border-ink/10 pb-2"
              >
                <span className="inline-flex items-center gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M15 3v10.5a4 4 0 1 1-4-4" />
                    <path d="M15 3c.5 3 3 5 5.5 5.5" />
                  </svg>
                  TikTok
                </span>
                <span className="italic-serif text-sakura3 group-hover:translate-x-1 transition-transform duration-500">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ink3">
          <p>
            © {year} Dar Sushii — Tous droits réservés.
          </p>
          <p className="flex items-center gap-3">
            <span className="italic-serif">Façonné avec attention</span>
            <span className="font-jp text-sakura3">桜</span>
            <span>dans le Grand Est</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
