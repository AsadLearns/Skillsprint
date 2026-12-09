import { useId } from 'react'

const BOLT = 'M14.6 2.8L5.6 13.6H11.4L9.4 21.2L18.4 10.4H12.6L14.6 2.8Z'

/**
 * Purple BAPE Aurora-themed animated Logo mark.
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
            <stop stopColor="#2e1065" />
            <stop offset="0.55" stopColor="#4c1d95" />
            <stop offset="1" stopColor="#090611" />
          </linearGradient>
          <linearGradient id={ring} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c084fc" />
            <stop offset="0.5" stopColor="#ec4899" />
            <stop offset="1" stopColor="#facc15" />
          </linearGradient>
          <linearGradient id={face} x1="6" y1="3" x2="18" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#faf5ff" />
            <stop offset="0.5" stopColor="#d8b4fe" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
          <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.1" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="1.5" y="1.5" width="21" height="21" rx="6.5" fill={`url(#${tile})`} />
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="6.5"
          fill="none"
          stroke={`url(#${ring})`}
          strokeWidth="1.25"
          strokeOpacity="0.9"
        />

        {animated && (
          <g className="logo-aurora-orbit">
            <circle cx="19.2" cy="5.2" r="1.15" fill="#facc15" filter={`url(#${glow})`} />
            <circle cx="4.8" cy="18.8" r="0.9" fill="#f472b6" />
          </g>
        )}

        <path d={BOLT} transform="translate(0.7, 0.8)" fill="#1e1b4b" opacity="0.8" />
        <path d={BOLT} fill={`url(#${face})`} filter={`url(#${glow})`} />
      </svg>
    </span>
  )
}

/**
 * Live alphabet-motion brand wordmark for SkillSprint.
 */
export function BrandWordmark({ className = 'text-xl' }) {
  const first = 'Skill'.split('')
  const second = 'Sprint'.split('')

  return (
    <span
      className={`inline-flex items-baseline font-display font-bold tracking-tight select-none ${className}`}
      aria-label="SkillSprint"
    >
      <span className="text-white inline-flex">
        {first.map((ch, idx) => (
          <span key={`s1-${idx}`} className="logo-letter lively-letter" style={{ '--i': idx }}>
            {ch}
          </span>
        ))}
      </span>
      <span className="inline-flex">
        {second.map((ch, idx) => (
          <span
            key={`s2-${idx}`}
            className="logo-letter lively-letter gradient-text"
            style={{ '--i': first.length + idx }}
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  )
}
