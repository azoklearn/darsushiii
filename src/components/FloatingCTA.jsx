import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function FloatingCTA() {
  const { count, subtotal, setOpen, open } = useCart()
  const [visible, setVisible] = useState(false)
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Pulse when count changes
  useEffect(() => {
    if (count === 0) return
    setPulse(true)
    const t = setTimeout(() => setPulse(false), 600)
    return () => clearTimeout(t)
  }, [count])

  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="Ouvrir le panier"
      className={`fixed bottom-6 right-6 z-[100] group transition-all duration-700 ease-[var(--ease-zen)] ${
        visible && !open ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 rounded-full bg-sakura3/40 ${pulse ? 'animate-ping' : ''}`}
      />

      <span className="relative flex items-center gap-3 bg-ink text-cream rounded-full pl-5 pr-6 py-4 shadow-[0_20px_50px_-15px_rgba(17,17,17,0.4)] transition-all duration-500 ease-[var(--ease-zen)] group-hover:bg-sakura3 group-hover:-translate-y-0.5">
        <span className="relative flex items-center justify-center h-7 w-7">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 2l1 4h10l1-4" />
            <path d="M3 6h18l-2 14H5L3 6z" />
          </svg>
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-cream text-ink text-[9px] font-semibold flex items-center justify-center">
              {count}
            </span>
          )}
        </span>

        <span className="flex flex-col items-start leading-tight">
          <span className="text-[10px] uppercase tracking-[0.28em] font-medium opacity-80">
            Commander
          </span>
          <span className="italic-serif text-sm">
            {subtotal > 0 ? `${subtotal.toFixed(0)} €` : 'Panier'}
          </span>
        </span>

        <span className="inline-block transition-transform duration-500 group-hover:translate-x-1 text-sm">
          →
        </span>
      </span>
    </button>
  )
}
