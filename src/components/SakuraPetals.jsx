import { useEffect, useRef } from 'react'

/**
 * Canvas-based sakura petals falling gently across the viewport.
 * - Uses a shape mix (ellipse + slight curve) for organic petals
 * - Respects prefers-reduced-motion (renders nothing)
 * - Scales petal count to viewport to stay performant on mobile
 */
export default function SakuraPetals() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mql.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let raf
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let petals = []

    const petalColors = [
      'rgba(247, 222, 222, 0.85)',
      'rgba(241, 200, 200, 0.75)',
      'rgba(252, 235, 235, 0.9)',
      'rgba(229, 167, 167, 0.6)'
    ]

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.scale(dpr, dpr)

      // Scale petal count by screen width
      const count = width < 640 ? 14 : width < 1024 ? 22 : 32
      petals = Array.from({ length: count }, () => spawn(true))
    }

    const spawn = (initial = false) => {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -20 - Math.random() * 200,
        size: 6 + Math.random() * 10,
        speedY: 0.25 + Math.random() * 0.7,
        speedX: -0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (-0.5 + Math.random()) * 0.015,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.005 + Math.random() * 0.012,
        swayAmp: 0.3 + Math.random() * 0.9,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        opacity: 0.5 + Math.random() * 0.5
      }
    }

    const drawPetal = (p) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.opacity
      ctx.fillStyle = p.color

      // Petal shape via bezier curves
      ctx.beginPath()
      ctx.moveTo(0, -p.size / 2)
      ctx.bezierCurveTo(
        p.size / 2, -p.size / 2,
        p.size / 2, p.size / 2,
        0, p.size / 2
      )
      ctx.bezierCurveTo(
        -p.size / 2, p.size / 2,
        -p.size / 2, -p.size / 2,
        0, -p.size / 2
      )
      ctx.closePath()
      ctx.fill()

      // Subtle center shadow for depth
      ctx.globalAlpha = p.opacity * 0.4
      ctx.strokeStyle = 'rgba(220, 160, 160, 0.35)'
      ctx.lineWidth = 0.5
      ctx.stroke()

      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]
        p.sway += p.swaySpeed
        p.x += p.speedX + Math.sin(p.sway) * p.swayAmp * 0.3
        p.y += p.speedY
        p.rot += p.rotSpeed

        drawPetal(p)

        // Respawn from top when off screen
        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          petals[i] = spawn(false)
        }
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    tick()

    let resizeTimeout
    const onResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(resize, 150)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      clearTimeout(resizeTimeout)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[60]"
      style={{ mixBlendMode: 'multiply' }}
    />
  )
}
