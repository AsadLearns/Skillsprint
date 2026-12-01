import { useEffect, useRef } from 'react'

/**
 * Global live aurora + floating particle canvas inspired by Section 5.
 * Renders subtle drifting aurora waves and luminous particles across the entire website.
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

    // Create luminous floating particles (gold, indigo, cyan, violet)
    const palette = [
      'rgba(99, 102, 241, 0.42)',  // indigo
      'rgba(139, 92, 246, 0.36)',  // violet
      'rgba(6, 182, 212, 0.36)',   // cyan
      'rgba(245, 158, 11, 0.38)',  // warm gold
    ]
    const particleCount = window.innerWidth < 768 ? 28 : 52
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (i % 3) + 1.4,
      vx: (Math.random() - 0.5) * 0.45 + 0.18,
      vy: (Math.random() - 0.5) * 0.35 - 0.1,
      color: palette[i % palette.length],
      phase: Math.random() * Math.PI * 2,
    }))

    let t = 0

    const render = () => {
      t += 0.012
      ctx.clearRect(0, 0, width, height)

      // Soft ambient aurora blobs
      const cx1 = width * 0.25 + Math.sin(t * 0.7) * 90 + (mouseX - width / 2) * 0.04
      const cy1 = height * 0.28 + Math.cos(t * 0.5) * 60 + (mouseY - height / 2) * 0.04
      const g1 = ctx.createRadialGradient(cx1, cy1, 10, cx1, cy1, Math.max(width, height) * 0.42)
      g1.addColorStop(0, 'rgba(99, 102, 241, 0.14)')
      g1.addColorStop(0.5, 'rgba(139, 92, 246, 0.07)')
      g1.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, width, height)

      const cx2 = width * 0.78 + Math.cos(t * 0.6) * 80 - (mouseX - width / 2) * 0.03
      const cy2 = height * 0.65 + Math.sin(t * 0.8) * 70 - (mouseY - height / 2) * 0.03
      const g2 = ctx.createRadialGradient(cx2, cy2, 10, cx2, cy2, Math.max(width, height) * 0.38)
      g2.addColorStop(0, 'rgba(6, 182, 212, 0.13)')
      g2.addColorStop(0.5, 'rgba(251, 191, 36, 0.06)')
      g2.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, width, height)

      // Flowing aurora ribbon waves
      for (let w = 0; w < 3; w++) {
        const baseY = height * (0.3 + w * 0.22)
        ctx.beginPath()
        ctx.moveTo(0, baseY)
        for (let x = 0; x <= width; x += 60) {
          const y =
            baseY +
            Math.sin(x * 0.004 + t + w * 1.4) * 32 +
            Math.cos(x * 0.002 - t * 0.7) * 18
          ctx.lineTo(x, y)
        }
        ctx.strokeStyle =
          w === 0
            ? 'rgba(99, 102, 241, 0.10)'
            : w === 1
            ? 'rgba(6, 182, 212, 0.09)'
            : 'rgba(245, 158, 11, 0.08)'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // Drifting luminous particles
      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.15
        p.y += p.vy + Math.cos(t * 0.9 + p.phase) * 0.15

        if (p.x > width + 20) p.x = -20
        if (p.x < -20) p.x = width + 20
        if (p.y > height + 20) p.y = -20
        if (p.y < -20) p.y = height + 20

        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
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
