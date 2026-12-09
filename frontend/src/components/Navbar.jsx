import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import Logo, { BrandWordmark } from './Logo'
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
} from 'lucide-react'

const navLinks = [
  { to: '/#workspace-library', label: 'Workspace', Icon: Layers, iconClass: 'text-yellow-300' },
  { to: '/builder', label: 'AI Builder', Icon: Sparkles, iconClass: 'text-fuchsia-400', badge: 'NEW' },
  { to: '/skills', label: 'Skills', Icon: Compass, iconClass: 'text-purple-300' },
  { to: '/features', label: 'Features', Icon: Cpu, iconClass: 'text-purple-300/80' },
  { to: '/faq', label: 'FAQ', Icon: HelpCircle, iconClass: 'text-purple-300/80' },
]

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

  const isActive = (path) => path && location.pathname === path

  return (
    <div className="sticky top-0 z-50 w-full px-4 sm:px-8 lg:px-12 pt-3 pb-1 pointer-events-none">
      <motion.nav
        initial={{ y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="pointer-events-auto max-w-[1440px] mx-auto rounded-2xl border border-purple-500/30 px-5 sm:px-7 py-2.5 flex items-center justify-between bg-[#120b24]/85 backdrop-blur-xl shadow-2xl shadow-purple-950/50 relative"
      >
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <Logo />
          <BrandWordmark className="text-xl" />
        </Link>

        {/* Floating Pill Navigation */}
        <div className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-purple-950/60 border border-purple-500/20">
          {navLinks.map((item) => {
            const active = isActive(item.to)
            const Icon = item.Icon
            return (
              <Link key={item.label} to={item.to} className="relative rounded-lg">
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-purple-600/35 rounded-lg border border-purple-400/40 shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold">
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-fuchsia-300' : item.iconClass}`} />
                  <span className={active ? 'text-white font-bold' : 'text-purple-200/80 hover:text-white'}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black">
                      {item.badge}
                    </span>
                  )}
                </span>
              </Link>
            )
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/70 hover:bg-purple-900/70 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-medium transition cursor-pointer"
            title="Quick Navigation (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-fuchsia-400" />
            <kbd className="text-[10px] font-mono font-bold text-purple-300">Ctrl K</kbd>
          </button>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-xs text-purple-100 font-semibold hover:text-white transition px-3 py-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-500/30"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-fuchsia-400" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-1.5 text-xs text-purple-200 font-semibold hover:text-white transition px-2.5 py-2 rounded-xl hover:bg-purple-900/40"
              >
                <User className="w-3.5 h-3.5 text-purple-300" />
                <span>Profile</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-purple-300 hover:text-rose-400 transition font-medium px-2.5 py-2 rounded-xl hover:bg-rose-500/10 cursor-pointer"
                title="Log out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-xs text-purple-200 hover:text-white transition font-semibold px-3 py-2">
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all shadow-md shadow-purple-900/40"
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
            className="p-2 rounded-xl bg-purple-950/70 border border-purple-500/30 text-purple-200 hover:text-white transition cursor-pointer"
            aria-label="Open Quick Navigation"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-purple-100 hover:text-white focus:outline-none transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute top-[calc(100%+8px)] left-0 w-full rounded-2xl bg-[#120b24]/95 backdrop-blur-xl border border-purple-500/30 px-5 py-5 lg:hidden flex flex-col gap-2 z-40 shadow-2xl"
            >
              {navLinks.map((item) => {
                const Icon = item.Icon
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={`font-semibold text-sm py-2.5 px-2.5 rounded-xl flex items-center justify-between ${
                      isActive(item.to)
                        ? 'bg-purple-600/30 text-white font-bold border border-purple-500/40'
                        : 'text-purple-200 hover:bg-purple-900/40 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.iconClass}`} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}

              <div className="border-t border-purple-500/20 pt-3 mt-1 flex flex-col gap-2">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="text-white font-bold py-2.5 px-2.5 rounded-xl hover:bg-purple-900/40 flex items-center gap-2.5 text-sm"
                    >
                      <LayoutDashboard className="w-4 h-4 text-fuchsia-400" />
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setIsOpen(false)}
                      className="text-purple-200 font-semibold py-2.5 px-2.5 rounded-xl hover:bg-purple-900/40 flex items-center gap-2.5 text-sm"
                    >
                      <User className="w-4 h-4 text-purple-300" />
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsOpen(false)
                      }}
                      className="text-left text-rose-400 font-semibold py-2.5 px-2.5 rounded-xl hover:bg-rose-500/10 cursor-pointer flex items-center gap-2.5 text-sm"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="text-center border border-purple-500/30 text-purple-100 py-2.5 rounded-xl font-semibold text-sm"
                    >
                      Log in
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsOpen(false)}
                      className="text-center bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white py-2.5 rounded-xl font-bold text-sm"
                    >
                      Get started
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  )
}

export default Navbar
