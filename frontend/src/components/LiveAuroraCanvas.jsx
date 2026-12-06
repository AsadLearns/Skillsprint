import { useEffect, useRef } from 'react'

/**
 * Live-animated Purple BAPE Camo + Neon Particle Canvas.
 * Renders organic morphing purple camo shapes, liquid waves, and glowing sparks
 * across the entire website.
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

    // Organic BAPE-inspired purple camo blobs
    const camoColors = [
      'rgba(76, 29, 149, 0.34)',   // deep plum (#4c1d95)
      'rgba(109, 40, 217, 0.28)',  // royal purple (#6d28d9)
      'rgba(147, 51, 234, 0.22)',  // electric violet (#9333ea)
      'rgba(192, 38, 211, 0.16)',  // neon orchid (#c026d3)
      'rgba(30, 27, 75, 0.45)',    // midnight indigo (#1e1b4b)
    ]

    const blobCount = window.innerWidth < 768 ? 10 : 16
    const blobs = Array.from({ length: blobCount }, (_, i) => ({
      x: (i / blobCount) * width + Math.random() * 120,
      y: Math.random() * height,
      rx: 120 + (i % 4) * 55,
      ry: 80 + ((i + 2) % 4) * 45,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.004,
      vx: (Math.random() - 0.5) * 0.35 + 0.12,
      vy: (Math.random() - 0.5) * 0.25,
      color: camoColors[i % camoColors.length],
      phase: Math.random() * Math.PI * 2,
    }))

    // Luminous floating sparks
    const sparkPalette = [
      'rgba(216, 180, 254, 0.65)', // lavender
      'rgba(192, 132, 252, 0.55)', // purple-400
      'rgba(244, 114, 182, 0.50)', // pink-400
      'rgba(250, 204, 21, 0.45)',  // gold accent
    ]
    const sparkCount = window.innerWidth < 768 ? 26 : 48
    const sparks = Array.from({ length: sparkCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (i % 3) + 1.2,
      vx: (Math.random() - 0.5) * 0.45 + 0.15,
      vy: (Math.random() - 0.5) * 0.35 - 0.12,
      color: sparkPalette[i % sparkPalette.length],
      phase: Math.random() * Math.PI * 2,
    }))

    let t = 0

    const drawCamoBlob = (b) => {
      ctx.save()
      const px = b.x + (mouseX - width / 2) * 0.025
      const py = b.y + (mouseY - height / 2) * 0.025
      ctx.translate(px, py)
      ctx.rotate(b.rot + Math.sin(t + b.phase) * 0.15)

      ctx.fillStyle = b.color
      ctx.beginPath()
      const points = 8
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2
        const wobble = 1 + Math.sin(angle * 3 + t * 1.4 + b.phase) * 0.22
        const x = Math.cos(angle) * b.rx * wobble
        const y = Math.sin(angle) * b.ry * wobble
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const render = () => {
      t += 0.012

      // Deep Purple BAPE Obsidian base gradient
      const bg = ctx.createLinearGradient(0, 0, width, height)
      bg.addColorStop(0, '#090611')
      bg.addColorStop(0.5, '#120a24')
      bg.addColorStop(1, '#080510')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      // Animate and draw organic purple camo blobs
      for (const b of blobs) {
        b.x += b.vx + Math.sin(t * 0.6 + b.phase) * 0.2
        b.y += b.vy + Math.cos(t * 0.5 + b.phase) * 0.2
        b.rot += b.vRot

        if (b.x > width + b.rx * 1.5) b.x = -b.rx * 1.5
        if (b.x < -b.rx * 1.5) b.x = width + b.rx * 1.5
        if (b.y > height + b.ry * 1.5) b.y = -b.ry * 1.5
        if (b.y < -b.ry * 1.5) b.y = height + b.ry * 1.5

        drawCamoBlob(b)
      }

      // Subtle neon purple energy waves
      for (let w = 0; w < 2; w++) {
        const baseY = height * (0.35 + w * 0.32)
        ctx.beginPath()
        ctx.moveTo(0, baseY)
        for (let x = 0; x <= width; x += 60) {
          const y =
            baseY +
            Math.sin(x * 0.004 + t * 1.2 + w * 1.8) * 34 +
            Math.cos(x * 0.002 - t * 0.8) * 20
          ctx.lineTo(x, y)
        }
        ctx.strokeStyle =
          w === 0 ? 'rgba(168, 85, 247, 0.14)' : 'rgba(232, 121, 249, 0.10)'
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
