import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Reservation() {
  const root = useRef(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    event: 'mariage',
    guests: '',
    message: ''
  })
  const [state, setState] = useState('idle') // idle | submitting | success

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-resa-title] > span', {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-resa-title]',
          start: 'top 80%'
        }
      })

      gsap.from('[data-resa-field]', {
        opacity: 0,
        y: 20,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-resa-form]',
          start: 'top 80%'
        }
      })

      gsap.from('[data-resa-side]', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-resa-form]',
          start: 'top 80%'
        }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setState('submitting')
    // Simulation d'envoi (remplacer par votre endpoint/API)
    setTimeout(() => {
      setState('success')
      setTimeout(() => {
        setForm({
          name: '',
          email: '',
          phone: '',
          date: '',
          event: 'mariage',
          guests: '',
          message: ''
        })
        setState('idle')
      }, 4000)
    }, 900)
  }

  return (
    <section id="reservation" ref={root} className="relative bg-cream py-24 md:py-40 overflow-hidden">
      <div className="grain-layer" />

      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 80% 20%, rgba(247,222,222,0.5), transparent 70%)'
        }}
      />

      <span
        aria-hidden
        className="absolute font-jp text-sakura2/20 pointer-events-none select-none leading-none"
        style={{ fontSize: 'clamp(14rem, 22vw, 26rem)', left: '-4%', bottom: '5%' }}
      >
        予
      </span>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-8 md:gap-16 items-start">
          {/* Left: Intro */}
          <div data-resa-side className="col-span-12 lg:col-span-5 lg:sticky lg:top-32">
            <p className="kicker mb-8 flex items-center gap-3">
              <span className="inline-block w-10 h-px bg-ink3/40" />
              <span>06 — Réservation</span>
            </p>
            <h2
              data-resa-title
              className="display text-ink text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em]"
            >
              <span className="reveal-line"><span className="inline-block">Faisons</span></span>
              <span className="reveal-line"><span className="italic-serif inline-block">connaissance.</span></span>
            </h2>

            <p className="mt-8 text-ink2 leading-relaxed max-w-md">
              Décrivez-nous votre événement — nous revenons vers vous sous 24 h avec une proposition sur mesure.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="italic-serif text-3xl text-sakura3 leading-none">✣</span>
                <div>
                  <p className="kicker mb-1">Réponse</p>
                  <p className="text-ink2 text-sm">Sous 24h, du lundi au samedi</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="italic-serif text-3xl text-sakura3 leading-none">✣</span>
                <div>
                  <p className="kicker mb-1">Zone</p>
                  <p className="text-ink2 text-sm">Blénod-les-PAM · Grand Est</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="italic-serif text-3xl text-sakura3 leading-none">✣</span>
                <div>
                  <p className="kicker mb-1">DM</p>
                  <p className="text-ink2 text-sm">Instagram · TikTok @dar.sushii</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form
            data-resa-form
            onSubmit={handleSubmit}
            className="col-span-12 lg:col-span-7 relative glass rounded-[4px] p-8 md:p-12"
          >
            {/* Form rows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              <div data-resa-field className="md:col-span-2">
                <label className="kicker block mb-3">01 — Nom complet</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Prénom & Nom"
                  className="field-input"
                />
              </div>

              <div data-resa-field>
                <label className="kicker block mb-3">02 — Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="vous@exemple.fr"
                  className="field-input"
                />
              </div>

              <div data-resa-field>
                <label className="kicker block mb-3">03 — Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+33 ..."
                  className="field-input"
                />
              </div>

              <div data-resa-field>
                <label className="kicker block mb-3">04 — Date de l'événement</label>
                <input
                  required
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div data-resa-field>
                <label className="kicker block mb-3">05 — Type d'événement</label>
                <select
                  name="event"
                  value={form.event}
                  onChange={handleChange}
                  className="field-input appearance-none pr-8"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 8 5' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0l4 5 4-5z' fill='%23111'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 6px center', backgroundSize: '8px' }}
                >
                  <option value="mariage">Mariage</option>
                  <option value="reception">Réception privée</option>
                  <option value="entreprise">Événement d'entreprise</option>
                  <option value="anniversaire">Anniversaire</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div data-resa-field>
                <label className="kicker block mb-3">06 — Nombre de convives</label>
                <input
                  type="number"
                  min="1"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="Ex. 50"
                  className="field-input"
                />
              </div>

              <div data-resa-field className="md:col-span-2">
                <label className="kicker block mb-3">07 — Votre message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Parlez-nous de votre événement, vos envies, vos contraintes..."
                  className="field-input resize-none"
                />
              </div>
            </div>

            {/* Submit row */}
            <div data-resa-field className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <p className="text-xs text-ink3 leading-relaxed max-w-sm">
                En envoyant ce formulaire, vous acceptez d'être recontacté·e par Dar Sushii. Vos données ne sont ni vendues ni partagées.
              </p>
              <button
                type="submit"
                disabled={state !== 'idle'}
                className="btn-ink disabled:opacity-50 disabled:cursor-wait"
              >
                <span>
                  {state === 'idle' && 'Envoyer la réservation'}
                  {state === 'submitting' && 'Envoi...'}
                  {state === 'success' && 'Réservation envoyée ✓'}
                </span>
                {state === 'idle' && <span className="arrow">→</span>}
              </button>
            </div>

            {/* Success overlay */}
            {state === 'success' && (
              <div
                className="absolute inset-0 glass rounded-[4px] flex items-center justify-center animate-[fadeIn_0.6s_ease]"
                style={{
                  background: 'rgba(247, 222, 222, 0.92)',
                  animation: 'fadeIn 0.6s ease'
                }}
              >
                <div className="text-center max-w-md p-8">
                  <span className="font-jp text-5xl text-ink">桜</span>
                  <h3 className="display italic-serif text-3xl md:text-4xl text-ink mt-6">
                    Merci.
                  </h3>
                  <p className="text-ink2 mt-4 leading-relaxed">
                    Votre demande a bien été envoyée. Nous revenons vers vous sous 24h.
                  </p>
                </div>
                <style>{`@keyframes fadeIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }`}</style>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
