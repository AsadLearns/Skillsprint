import { useNavigate, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { Map, ShieldAlert, Mic, Brain, LayoutDashboard, Search, User } from 'lucide-react'

/**
 * Clean, Niche Workspace Header
 * Minimalist typography, subtle active indicators, and direct home navigation on logo click.
 */
export default function CoolHeader({ onOpenWarRoom, onOpenViva }) {
  const navigate = useNavigate()
  const location = useLocation()

  const navBtn = (active) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
      active
        ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200/80'
        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 border border-transparent'
    }`

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-xl border-b border-slate-200/70 transition-all select-none">
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        {/* Left: Brand Logo -> Navigates to Home Page */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 cursor-pointer group text-left"
          title="Go to Home"
        >
          <Logo size="w-7 h-7 sm:w-8 sm:h-8" />
          <span className="font-display font-bold text-xl tracking-tight text-slate-950 group-hover:text-indigo-600 transition-colors">
            Skill<span className="gradient-text font-bold">Sprint</span>
          </span>
        </button>

        {/* Center: Clean Niche Navigation */}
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
            <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
            <span>War Room</span>
          </button>

          <button
            type="button"
            onClick={() => (onOpenViva ? onOpenViva() : navigate('/roadmap'))}
            className={navBtn(false)}
          >
            <Mic className="w-3.5 h-3.5 text-violet-500" />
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

        {/* Right: Quick Nav + Profile */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('skillsprint:open-command-palette'))}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/80 text-slate-500 hover:text-slate-900 text-xs font-medium transition cursor-pointer"
            title="Quick Navigation (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-indigo-600" />
            <kbd className="text-[10px] font-mono font-semibold text-slate-500">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
              location.pathname === '/profile'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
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
