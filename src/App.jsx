import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Loader from './components/Loader.jsx'
import SakuraPetals from './components/SakuraPetals.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Story from './components/Story.jsx'
import Menu from './components/Menu.jsx'
import Gallery from './components/Gallery.jsx'
import Events from './components/Events.jsx'
import Reservation from './components/Reservation.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Loader: minimum 2.2s display, then fade out
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    // Refresh ScrollTrigger after loader unmounts & layout settles
    if (!loading) {
      const id = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(id)
    }
  }, [loading])

  return (
    <>
      {loading && <Loader />}

      <div aria-hidden={loading} className={loading ? 'pointer-events-none' : ''}>
        <SakuraPetals />
        <Navbar />

        <main>
          <Hero />
          <Story />
          <Menu />
          <Gallery />
          <Events />
          <Reservation />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}
