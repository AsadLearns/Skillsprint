import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'
import {
  Sparkles,
  Compass,
  Layers,
  Cpu,
  HelpCircle,
  Search,
  LayoutDashboard,
  User,
  LogOut,
  Menu,
  X,
  Box,
} from 'lucide-react'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('skillsprint:open-command-palette'))
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="sticky top-0 z-50 w-full animate-fade-in">
      <nav className="nav-surface relative border-b border-slate-200/80 px-6 py-3.5 flex items-center justify-between bg-white/85 backdrop-blur-md shadow-sm">
        <Link to="/" className="flex items-center gap-2.5 group">
          <Logo />
          <div className="flex items-center gap-2">
            <span className="font-sans text-xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
              Skill
              <span className="font-cursive text-2xl font-bold text-indigo-600 ml-0.5">
                Sprint
              </span>
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600 font-semibold">
          <Link
            to="/builder"
            className={`transition flex items-center gap-1.5 ${
              isActive('/builder')
                ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5'
                : 'hover:text-slate-950'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>AI Builder</span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-black tracking-normal">
              NEW
            </span>
          </Link>
          <Link
            to="/skills"
            className={`transition flex items-center gap-1.5 ${
              isActive('/skills')
                ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5'
                : 'hover:text-slate-950'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-cyan-600" />
            <span>Skills</span>
          </Link>
          <a
            href="/#fullpage-scroll-effects"
            className="hover:text-slate-950 transition flex items-center gap-1.5"
          >
            <Box className="w-3.5 h-3.5 text-violet-600" />
            <span>Scroll 3D</span>
          </a>
          <Link
            to="/features"
            className={`transition flex items-center gap-1.5 ${
              isActive('/features')
                ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5'
                : 'hover:text-slate-950'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            <span>Features</span>
          </Link>
          <Link
            to="/how-it-works"
            className={`transition flex items-center gap-1.5 ${
              isActive('/how-it-works')
                ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5'
                : 'hover:text-slate-950'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-slate-500" />
            <span>Process</span>
          </Link>
          <Link
            to="/faq"
            className={`transition flex items-center gap-1.5 ${
              isActive('/faq')
                ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 pb-0.5'
                : 'hover:text-slate-950'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>FAQ</span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-medium transition cursor-pointer"
            title="Quick Navigation (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-indigo-600" />
            <span>Quick Nav</span>
            <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white border border-slate-200 rounded text-slate-500">
              Ctrl K
            </kbd>
          </button>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-sm text-slate-700 font-semibold hover:text-indigo-600 transition px-2.5 py-1.5 rounded-lg hover:bg-indigo-50/60"
              >
                <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-1.5 text-sm text-slate-600 font-semibold hover:text-slate-950 transition px-2.5 py-1.5 rounded-lg hover:bg-slate-100"
              >
                <User className="w-4 h-4 text-slate-500" />
                <span>Profile</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-rose-600 transition font-medium px-2.5 py-1.5 rounded-lg hover:bg-rose-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-slate-700 hover:text-slate-950 transition font-semibold px-3 py-2">
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs px-4 py-2.5 rounded-xl font-bold transition-all shadow-md hover:shadow-indigo-500/25 hover:scale-[1.02]"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:text-indigo-600 transition cursor-pointer"
            aria-label="Open Quick Navigation"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 text-slate-700 hover:text-slate-950 focus:outline-none transition-all duration-300 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-slate-200 px-6 py-6 lg:hidden flex flex-col gap-3 z-40 animate-slide-down shadow-2xl">
            <Link
              to="/builder"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/builder') ? 'text-indigo-600 font-extrabold' : 'text-slate-700 hover:text-slate-950'
              } font-bold transition py-2.5 border-b border-slate-100 flex items-center justify-between`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                AI Builder (Prompt to Work)
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-indigo-600 text-white font-bold">NEW</span>
            </Link>
            <Link
              to="/skills"
              onClick={() => setIsOpen(false)}
              className={`${
                isActive('/skills') ? 'text-indigo-600 font-extrabold' : 'text-slate-700 hover:text-slate-950'
              } font-bold transition py-2.5 border-b border-slate-100 flex items-center gap-2`}
            >
              <Compass className="w-4 h-4 text-cyan-600" />
              Skills Catalog
            </Link>
            <a
              href="/#fullpage-scroll-effects"
              onClick={() => setIsOpen(false)}
              className="text-slate-700 hover:text-slate-950 font-bold transition py-2.5 border-b border-slate-100 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Box className="w-4 h-4 text-violet-600" />
                Scroll 3D Effects
              </span>
              <span className="text-xs text-indigo-600 font-mono font-bold">fullPage</span>
            </a>
            <Link to="/features" onClick={() => setIsOpen(false)} className={`${isActive('/features') ? 'text-indigo-600 font-extrabold' : 'text-slate-700 hover:text-slate-950'} font-bold transition py-2.5 border-b border-slate-100 flex items-center gap-2`}>
              <Layers className="w-4 h-4 text-slate-500" />
              Features
            </Link>
            <Link to="/how-it-works" onClick={() => setIsOpen(false)} className={`${isActive('/how-it-works') ? 'text-indigo-600 font-extrabold' : 'text-slate-700 hover:text-slate-950'} font-bold transition py-2.5 border-b border-slate-100 flex items-center gap-2`}>
              <Cpu className="w-4 h-4 text-slate-500" />
              Process
            </Link>
            <Link to="/faq" onClick={() => setIsOpen(false)} className={`${isActive('/faq') ? 'text-indigo-600 font-extrabold' : 'text-slate-700 hover:text-slate-950'} font-bold transition py-2.5 border-b border-slate-100 flex items-center gap-2`}>
              <HelpCircle className="w-4 h-4 text-slate-500" />
              FAQ
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-slate-900 font-bold py-2.5 border-b border-slate-100 flex items-center gap-2">
                  <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                  Dashboard
                </Link>
                <Link to="/profile" onClick={() => setIsOpen(false)} className="text-slate-700 font-bold py-2.5 border-b border-slate-100 flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-500" />
                  Profile
                </Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-left text-slate-700 hover:text-rose-600 font-bold transition py-2.5 cursor-pointer flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-slate-800 hover:text-slate-950 font-bold py-2.5 border-b border-slate-100">Log in</Link>
                <Link to="/signup" onClick={() => setIsOpen(false)} className="bg-indigo-600 text-white text-center py-3 rounded-xl font-bold mt-2 shadow-md">Get started</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </div>
  )
}

export default Navbar
