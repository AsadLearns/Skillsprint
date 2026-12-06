import { useEffect, useRef } from 'react'

/**
 * Transparent live animation overlay rendered on top of the Purple BAPE Camo background.
 * Draws glowing neon purple/pink/gold sparks and subtle flowing energy waves
 * without covering the camo pattern underneath.
 */
export default function LiveAuroraCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let mouseX = width * 0.5
    let mouseY = height * 0.4
    let animId = null

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    // Luminous floating sparks matching the Purple BAPE Camo palette
    const sparkPalette = [
      'rgba(109, 40, 217, 0.55)',  // royal purple
      'rgba(147, 51, 234, 0.55)',  // electric violet
      'rgba(236, 72, 153, 0.50)',  // pink accent
      'rgba(255, 255, 255, 0.70)', // crisp white glow
    ]
    const sparkCount = window.innerWidth < 768 ? 24 : 44
    const sparks = Array.from({ length: sparkCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (i % 3) + 1.5,
      vx: (Math.random() - 0.5) * 0.45 + 0.14,
      vy: (Math.random() - 0.5) * 0.35 - 0.12,
      color: sparkPalette[i % sparkPalette.length],
      phase: Math.random() * Math.PI * 2,
    }))

    let t = 0

    const render = () => {
      t += 0.014
      // Keep canvas transparent so /bape-purple-camo.jpg underneath is 100% visible
      ctx.clearRect(0, 0, width, height)

      // Subtle cursor-reactive royal purple aura
      const gx = width * 0.5 + (mouseX - width / 2) * 0.15
      const gy = height * 0.4 + (mouseY - height / 2) * 0.15
      const aura = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.45)
      aura.addColorStop(0, 'rgba(139, 92, 246, 0.18)')
      aura.addColorStop(0.6, 'rgba(192, 38, 211, 0.08)')
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = aura
      ctx.fillRect(0, 0, width, height)

      // Flowing purple energy waves
      for (let w = 0; w < 2; w++) {
        const baseY = height * (0.32 + w * 0.36)
        ctx.beginPath()
        ctx.moveTo(0, baseY)
        for (let x = 0; x <= width; x += 60) {
          const y =
            baseY +
            Math.sin(x * 0.004 + t * 1.2 + w * 1.8) * 30 +
            Math.cos(x * 0.002 - t * 0.8) * 18
          ctx.lineTo(x, y)
        }
        ctx.strokeStyle =
          w === 0 ? 'rgba(109, 40, 217, 0.22)' : 'rgba(192, 38, 211, 0.16)'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // Floating luminous sparks
      for (const s of sparks) {
        s.x += s.vx + Math.sin(t + s.phase) * 0.15
        s.y += s.vy + Math.cos(t * 0.9 + s.phase) * 0.15

        if (s.x > width + 20) s.x = -20
        if (s.x < -20) s.x = width + 20
        if (s.y > height + 20) s.y = -20
        if (s.y < -20) s.y = height + 20

        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      animId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (animId) cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  )
}
