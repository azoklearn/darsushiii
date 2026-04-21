import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function CartDrawer() {
  const { items, subtotal, count, inc, dec, remove, clear, open, setOpen } = useCart()
  const [checkoutState, setCheckoutState] = useState('idle') // idle | processing | success

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const handleCheckout = () => {
    // Structure Stripe-ready — remplacez par votre appel serveur
    // fetch('/api/create-checkout-session', { method: 'POST', body: JSON.stringify({ items }) })
    //   .then(res => res.json()).then(({ url }) => window.location.href = url)
    setCheckoutState('processing')
    setTimeout(() => {
      setCheckoutState('success')
      setTimeout(() => {
        clear()
        setOpen(false)
        setCheckoutState('idle')
      }, 2500)
    }, 1200)
  }

  const deliveryEstimate = subtotal > 0 ? (subtotal >= 70 ? 0 : 8) : 0
  const total = subtotal + deliveryEstimate

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[110] bg-ink/40 backdrop-blur-sm transition-opacity duration-700 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Panier"
        className={`fixed top-0 right-0 bottom-0 z-[120] w-full max-w-[460px] bg-cream shadow-2xl transition-transform duration-700 ease-[var(--ease-zen)] flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="grain-layer" />

        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(247,222,222,0.5), transparent 70%)' }}
        />

        {/* Header */}
        <header className="relative px-6 md:px-8 pt-8 pb-6 border-b border-ink/10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="kicker mb-2">— Panier</p>
              <h2 className="display text-3xl md:text-4xl text-ink tracking-tight leading-none">
                Votre <span className="italic-serif">sélection</span>
              </h2>
              <p className="mt-3 text-sm text-ink3">
                {count === 0 && 'Aucun article sélectionné'}
                {count === 1 && '1 article'}
                {count > 1 && `${count} articles`}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fermer le panier"
              className="h-10 w-10 flex items-center justify-center rounded-full border border-ink/15 hover:border-ink hover:bg-ink hover:text-cream transition-all duration-500"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>
        </header>

        {/* Items */}
        <div className="relative flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-8 py-16">
              <span className="font-jp text-5xl text-sakura2/80 mb-6">空</span>
              <h3 className="display italic-serif text-3xl text-ink mb-3">
                Panier vide
              </h3>
              <p className="text-ink3 text-sm leading-relaxed max-w-xs">
                Ajoutez vos bouchées favorites depuis la carte pour commencer.
              </p>
              <button
                onClick={() => {
                  setOpen(false)
                  setTimeout(() => {
                    document.querySelector('#carte')?.scrollIntoView({ behavior: 'smooth' })
                  }, 400)
                }}
                className="mt-8 btn-ink"
              >
                <span>Parcourir la carte</span>
                <span className="arrow">→</span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-ink/10">
              {items.map((item, idx) => (
                <li key={item.id} className="group px-6 md:px-8 py-6 flex gap-4 hover:bg-beige/50 transition-colors duration-500">
                  <span className="italic-serif text-3xl text-sakura3 leading-none shrink-0 mt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-display text-lg text-ink leading-tight">
                          {item.name}
                        </h4>
                        {item.subtitle && (
                          <p className="italic-serif text-sakura3 text-sm mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                        {item.pieces && (
                          <p className="kicker mt-2">
                            {item.pieces} {item.pieces > 1 ? 'pièces' : 'pièce'}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => remove(item.id)}
                        aria-label={`Retirer ${item.name}`}
                        className="opacity-0 group-hover:opacity-100 text-ink3 hover:text-ink transition-all duration-500 text-xs uppercase tracking-[0.2em]"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      {/* Qty controls */}
                      <div className="flex items-center gap-1 border border-ink/15 rounded-full">
                        <button
                          onClick={() => dec(item.id)}
                          aria-label="Diminuer la quantité"
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-ink hover:text-cream transition-colors duration-300"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-medium tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => inc(item.id)}
                          aria-label="Augmenter la quantité"
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-ink hover:text-cream transition-colors duration-300"
                        >
                          +
                        </button>
                      </div>

                      <p className="display text-xl text-ink tabular-nums">
                        {(item.price * item.qty).toFixed(0)}
                        <span className="italic-serif text-sm ml-0.5">€</span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer (checkout) */}
        {items.length > 0 && (
          <footer className="relative border-t border-ink/10 px-6 md:px-8 pt-6 pb-8 bg-cream/90 backdrop-blur-xl">
            {/* Summary */}
            <dl className="space-y-2 pb-4 border-b border-ink/10 text-sm">
              <div className="flex justify-between text-ink2">
                <dt>Sous-total</dt>
                <dd className="tabular-nums">{subtotal.toFixed(2)} €</dd>
              </div>
              <div className="flex justify-between text-ink2">
                <dt>Livraison</dt>
                <dd className="tabular-nums">
                  {deliveryEstimate === 0 ? (
                    <span className="italic-serif text-sakura3">Offerte</span>
                  ) : (
                    `${deliveryEstimate.toFixed(2)} €`
                  )}
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between pt-4 pb-5">
              <dt className="kicker">Total</dt>
              <dd className="display text-3xl text-ink tabular-nums">
                {total.toFixed(2)}
                <span className="italic-serif text-base ml-0.5">€</span>
              </dd>
            </div>

            {subtotal < 70 && (
              <p className="text-xs text-ink3 mb-4 flex items-center gap-2">
                <span className="italic-serif text-sakura3">✣</span>
                Plus que {(70 - subtotal).toFixed(2)} € pour la livraison offerte.
              </p>
            )}

            <button
              onClick={handleCheckout}
              disabled={checkoutState !== 'idle'}
              className="w-full btn-ink justify-center !py-5 disabled:opacity-70 disabled:cursor-wait"
            >
              <span>
                {checkoutState === 'idle' && 'Procéder au paiement'}
                {checkoutState === 'processing' && 'Redirection...'}
                {checkoutState === 'success' && 'Commande envoyée ✓'}
              </span>
              {checkoutState === 'idle' && <span className="arrow">→</span>}
            </button>

            <p className="mt-4 text-[10px] text-center text-ink3 uppercase tracking-[0.25em]">
              Paiement sécurisé · Stripe
            </p>
          </footer>
        )}
      </aside>
    </>
  )
}
