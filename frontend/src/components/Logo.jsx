import { useId } from 'react'

// Bolt outline, shared by the lit front face and the extruded body behind it.
const BOLT = 'M14.6 2.8L5.6 13.6H11.4L9.4 21.2L18.4 10.4H12.6L14.6 2.8Z'

/**
 * Aurora-themed animated Logo mark matching LiveAuroraCanvas.
 * Features a deep cosmic tile, animated aurora border ring, luminous bolt,
 * and an orbiting golden-cyan spark particle.
 */
export default function Logo({ size = 'w-8 h-8', animated = true }) {
  const uid = useId().replace(/:/g, '')
  const face = `face-${uid}`
  const tile = `tile-${uid}`
  const ring = `ring-${uid}`
  const glow = `glow-${uid}`

  return (
    <span className={`inline-block shrink-0 ${animated ? 'logo-3d' : ''}`}>
      <svg
        className={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SkillSprint"
      >
        <defs>
          <linearGradient id={tile} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0f172a" />
            <stop offset="0.55" stopColor="#1e1b4b" />
            <stop offset="1" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={ring} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" />
            <stop offset="0.5" stopColor="#06b6d4" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id={face} x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e0f2fe" />
            <stop offset="0.5" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
          <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.1" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Cosmic aurora tile */}
        <rect x="1.5" y="1.5" width="21" height="21" rx="6.5" fill={`url(#${tile})`} />
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="6.5"
          fill="none"
          stroke={`url(#${ring})`}
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />

        {/* Orbiting aurora spark */}
        {animated && (
          <g className="logo-aurora-orbit">
            <circle cx="19.2" cy="5.2" r="1.15" fill="#fbbf24" filter={`url(#${glow})`} />
            <circle cx="4.8" cy="18.8" r="0.9" fill="#22d3ee" />
          </g>
        )}

        {/* Extruded bolt depth */}
        <path
          d={BOLT}
          transform="translate(0.7, 0.8)"
          fill="#312e81"
          opacity="0.7"
        />

        {/* Luminous front bolt */}
        <path
          d={BOLT}
          fill={`url(#${face})`}
          filter={`url(#${glow})`}
        />
      </svg>
    </span>
  )
}

/**
 * Live alphabet-motion brand wordmark for SkillSprint.
 * Each character floats in a continuous staggered wave synced with the aurora theme.
 */
export function BrandWordmark({ className = 'text-xl' }) {
  const first = 'Skill'.split('')
  const second = 'Sprint'.split('')

  return (
    <span
      className={`inline-flex items-baseline font-display font-bold tracking-tight select-none ${className}`}
      aria-label="SkillSprint"
    >
      <span className="text-slate-950 inline-flex">
        {first.map((ch, idx) => (
          <span
            key={`s1-${idx}`}
            className="logo-letter"
            style={{ '--i': idx }}
          >
            {ch}
          </span>
        ))}
      </span>
      <span className="inline-flex">
        {second.map((ch, idx) => (
          <span
            key={`s2-${idx}`}
            className="logo-letter gradient-text"
            style={{ '--i': first.length + idx }}
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  )
}
