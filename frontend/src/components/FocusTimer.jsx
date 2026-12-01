import { useState, useEffect } from 'react'
import { Timer, Play, Pause, RotateCcw, Coffee, Zap, ChevronDown } from 'lucide-react'

const FOCUS_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60

export default function FocusTimer() {
  const [expanded, setExpanded] = useState(false)
  const [mode, setMode] = useState('focus') // 'focus' | 'break'
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS)
  const [running, setRunning] = useState(false)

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
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="fixed bottom-6 right-24 z-40 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg hover:shadow-xl hover:border-indigo-300 text-slate-800 text-xs font-mono font-bold transition-all cursor-pointer group"
        title="Open Sprint Focus Timer"
      >
        <span
          className={`w-2 h-2 rounded-full ${
            running ? 'bg-emerald-500 animate-pulse' : 'bg-indigo-600'
          }`}
        />
        <Timer className="w-4 h-4 text-indigo-600 group-hover:rotate-12 transition-transform" />
        <span>{mins}:{secs}</span>
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-24 z-40 w-72 bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-2xl p-4 text-slate-800 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
            <Timer className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-900 font-heading">Sprint Focus</p>
            <p className="text-[10px] font-mono text-slate-500">Pomodoro Study Timer</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          aria-label="Minimize Focus Timer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 mb-3">
        <button
          type="button"
          onClick={() => switchMode('focus')}
          className={`py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
            mode === 'focus'
              ? 'bg-white text-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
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
              ? 'bg-white text-emerald-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Coffee className="w-3.5 h-3.5" />
          <span>5m Break</span>
        </button>
      </div>

      {/* Clock */}
      <div className="text-center py-2">
        <div className="font-mono text-4xl font-black tracking-tight text-slate-950">
          {mins}:{secs}
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-3">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              mode === 'focus' ? 'bg-indigo-600' : 'bg-emerald-500'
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
          className={`flex-1 py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs ${
            running
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{running ? 'Pause' : 'Start'}</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
          aria-label="Reset Timer"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
