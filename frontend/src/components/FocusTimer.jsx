import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Zap,
  ChevronDown,
  Move,
} from 'lucide-react'

const FOCUS_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60
const LONG_PRESS_MS = 250
const STORAGE_KEY = 'skillsprint_timer_pos'

function clampPosition(x, y, width, height) {
  const pad = 12
  const maxX = Math.max(pad, window.innerWidth - width - pad)
  const maxY = Math.max(pad, window.innerHeight - height - pad)
  return {
    x: Math.min(Math.max(pad, x), maxX),
    y: Math.min(Math.max(pad, y), maxY),
  }
}

export default function FocusTimer() {
  const [expanded, setExpanded] = useState(false)
  const [mode, setMode] = useState('focus') // 'focus' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS)
  const [running, setRunning] = useState(false)

  // Floating position (top-left coordinates in viewport)
  const [pos, setPos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
          return clampPosition(parsed.x, parsed.y, 160, 56)
        }
      }
    } catch {
      // ignore storage errors
    }
    if (typeof window !== 'undefined') {
      return {
        x: Math.max(16, window.innerWidth - 220),
        y: Math.max(16, window.innerHeight - 76),
      }
    }
    return { x: 24, y: 24 }
  })

  const [isDragging, setIsDragging] = useState(false)
  const [holdReady, setHoldReady] = useState(false)

  const containerRef = useRef(null)
  const longPressTimerRef = useRef(null)
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  })
  const suppressClickRef = useRef(false)

  // Countdown tick
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          const nextMode = mode === 'focus' ? 'break' : 'focus'
          setMode(nextMode)
          return nextMode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [running, mode])

  // Keep inside viewport on resize or expand/collapse
  const keepInBounds = useCallback(() => {
    const el = containerRef.current
    const w = el ? el.offsetWidth : expanded ? 288 : 140
    const h = el ? el.offsetHeight : expanded ? 270 : 48
    setPos((prev) => clampPosition(prev.x, prev.y, w, h))
  }, [expanded])

  useEffect(() => {
    keepInBounds()
  }, [expanded, keepInBounds])

  useEffect(() => {
    window.addEventListener('resize', keepInBounds)
    return () => window.removeEventListener('resize', keepInBounds)
  }, [keepInBounds])

  // Save position
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pos))
    } catch {
      // ignore storage errors
    }
  }, [pos])

  const clearLongPress = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }

  const handlePointerDown = (e) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return

    // Don't hijack clicks on interactive buttons inside expanded view
    if (expanded && e.target.closest('button')) return

    clearLongPress()
    const el = containerRef.current
    const startX = e.clientX
    const startY = e.clientY
    const originX = pos.x
    const originY = pos.y
    const pointerId = e.pointerId

    dragStateRef.current = {
      active: false,
      pointerId,
      startX,
      startY,
      originX,
      originY,
      moved: false,
    }

    longPressTimerRef.current = setTimeout(() => {
      dragStateRef.current.active = true
      setHoldReady(true)
      setIsDragging(true)
      suppressClickRef.current = true
      try {
        el?.setPointerCapture?.(pointerId)
      } catch {
        // ignore capture errors
      }
    }, LONG_PRESS_MS)
  }

  const handlePointerMove = (e) => {
    const st = dragStateRef.current
    if (st.pointerId !== e.pointerId) return

    const dx = e.clientX - st.startX
    const dy = e.clientY - st.startY

    // If user moves far before long press finishes, cancel long-press
    if (!st.active) {
      if (Math.hypot(dx, dy) > 8) {
        clearLongPress()
      }
      return
    }

    st.moved = true
    const el = containerRef.current
    const w = el ? el.offsetWidth : expanded ? 288 : 140
    const h = el ? el.offsetHeight : expanded ? 270 : 48
    setPos(clampPosition(st.originX + dx, st.originY + dy, w, h))
  }

  const endDrag = (e) => {
    clearLongPress()
    const st = dragStateRef.current
    if (st.active) {
      try {
        containerRef.current?.releasePointerCapture?.(e.pointerId)
      } catch {
        // ignore
      }
      setTimeout(() => {
        suppressClickRef.current = false
      }, 60)
    }
    dragStateRef.current.active = false
    dragStateRef.current.pointerId = null
    setIsDragging(false)
    setHoldReady(false)
  }

  const switchMode = (nextMode) => {
    setRunning(false)
    setMode(nextMode)
    setSecondsLeft(nextMode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS)
  }

  const handleReset = () => {
    setRunning(false)
    setSecondsLeft(mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS)
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')
  const total = mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS
  const pct = Math.round(((total - secondsLeft) / total) * 100)

  if (!expanded) {
    return (
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          touchAction: 'none',
        }}
        className={`fixed z-50 select-none ${
          isDragging ? 'cursor-grabbing scale-105' : 'cursor-pointer'
        } transition-transform duration-150`}
      >
        <button
          type="button"
          onClick={() => {
            if (suppressClickRef.current) return
            setExpanded(true)
          }}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full poly-card oldskool-shadow text-white text-xs font-mono font-bold group ${
            isDragging
              ? 'ring-2 ring-yellow-300 border-yellow-300 shadow-[0_0_24px_rgba(250,204,21,0.45)]'
              : 'hover:border-pink-400'
          }`}
          title="Click to open • Long-press & drag to move"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isDragging
                ? 'bg-yellow-300 animate-ping'
                : running
                ? 'bg-emerald-400 animate-pulse'
                : 'bg-pink-400'
            }`}
          />
          <Timer className="w-4 h-4 text-purple-300 group-hover:rotate-12 transition-transform" />
          <span className="tracking-wider">{mins}:{secs}</span>
          <Move
            className={`w-3.5 h-3.5 transition-colors ${
              holdReady || isDragging ? 'text-yellow-300' : 'text-purple-300/60'
            }`}
          />
        </button>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        touchAction: 'none',
      }}
      className={`fixed z-50 w-72 poly-card oldskool-shadow p-4 text-white select-none ${
        isDragging
          ? 'cursor-grabbing scale-[1.02] ring-2 ring-yellow-300'
          : 'cursor-grab'
      } transition-transform duration-150`}
    >
      {/* Drag Handle Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white oldskool-shadow-sm">
            <Timer className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-black text-white font-display flex items-center gap-1.5">
              Sprint Focus
              {isDragging && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-yellow-300 text-purple-950">
                  MOVING
                </span>
              )}
            </p>
            <p className="text-[10px] font-mono text-purple-300/75">
              Hold anywhere to move
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="p-1.5 rounded-lg text-purple-300 hover:text-white hover:bg-purple-900/60 transition cursor-pointer"
          aria-label="Minimize Focus Timer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#120b24]/90 border border-purple-500/30 mb-3">
        <button
          type="button"
          onClick={() => switchMode('focus')}
          className={`py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            mode === 'focus'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xs'
              : 'text-purple-300 hover:text-white'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>25m Focus</span>
        </button>
        <button
          type="button"
          onClick={() => switchMode('break')}
          className={`py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            mode === 'break'
              ? 'bg-emerald-500 text-slate-950 shadow-xs'
              : 'text-purple-300 hover:text-white'
          }`}
        >
          <Coffee className="w-3.5 h-3.5" />
          <span>5m Break</span>
        </button>
      </div>

      {/* Clock */}
      <div className="text-center py-2">
        <div className="font-mono text-4xl font-black tracking-tight text-white">
          {mins}:{secs}
        </div>
        <div className="w-full h-2 bg-purple-950/90 rounded-full overflow-hidden mt-3 border border-purple-500/30">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              mode === 'focus'
                ? 'bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300'
                : 'bg-emerald-400'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 mt-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition cursor-pointer oldskool-btn ${
            running
              ? 'bg-yellow-300 text-purple-950'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
          }`}
        >
          {running ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
          <span>{running ? 'Pause' : 'Start'}</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-2.5 rounded-xl bg-[#1a1132] border border-purple-500/35 hover:border-pink-400 text-purple-200 hover:text-white transition cursor-pointer"
          aria-label="Reset Timer"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
