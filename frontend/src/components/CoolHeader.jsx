import { useNavigate, useLocation } from 'react-router-dom'
import Logo, { BrandWordmark } from './Logo'
import { Map, ShieldAlert, Mic, Brain, LayoutDashboard, Search, User } from 'lucide-react'

/**
 * Stretched Purple BAPE Workspace Header
 */
export default function CoolHeader({ onOpenWarRoom, onOpenViva }) {
  const navigate = useNavigate()
  const location = useLocation()

  const navBtn = (active) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
      active
        ? 'bg-purple-600/35 text-white font-semibold border border-purple-400/40'
        : 'text-purple-200/80 hover:text-white hover:bg-purple-900/40 border border-transparent'
    }`

  return (
    <header className="sticky top-0 z-50 w-full bg-[#120b24]/85 backdrop-blur-xl border-b border-purple-500/25 transition-all select-none">
      <nav className="max-w-[1440px] mx-auto px-6 md:px-10 py-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 cursor-pointer group text-left"
          title="Go to Home"
        >
          <Logo size="w-7 h-7 sm:w-8 sm:h-8" />
          <BrandWordmark className="text-xl" />
        </button>

        <div className="hidden md:flex items-center gap-1">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className={navBtn(location.pathname === '/dashboard')}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/roadmap')}
            className={navBtn(location.pathname === '/roadmap')}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Roadmap</span>
          </button>

          <button
            type="button"
            onClick={() => (onOpenWarRoom ? onOpenWarRoom() : navigate('/roadmap'))}
            className={navBtn(false)}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-pink-400" />
            <span>War Room</span>
          </button>

          <button
            type="button"
            onClick={() => (onOpenViva ? onOpenViva() : navigate('/roadmap'))}
            className={navBtn(false)}
          >
            <Mic className="w-3.5 h-3.5 text-purple-300" />
            <span>Viva</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/quiz')}
            className={navBtn(location.pathname === '/quiz')}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Quiz Studio</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('skillsprint:open-command-palette'))}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-purple-950/70 hover:bg-purple-900/70 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-medium transition cursor-pointer"
            title="Quick Navigation (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-fuchsia-400" />
            <kbd className="text-[10px] font-mono font-semibold text-purple-300">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
              location.pathname === '/profile'
                ? 'bg-purple-600 text-white border-purple-400'
                : 'bg-purple-950/60 hover:bg-purple-900/60 text-purple-100 border-purple-500/30'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
