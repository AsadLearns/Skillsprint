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
  Box,
} from 'lucide-react'

const navLinks = [
  { to: '/builder', label: 'AI Builder', Icon: Sparkles, iconClass: 'text-indigo-600', badge: 'NEW' },
  { to: '/skills', label: 'Skills', Icon: Compass, iconClass: 'text-cyan-600' },
  { href: '/#fullpage-scroll-effects', label: 'Scroll 3D', Icon: Box, iconClass: 'text-violet-600' },
  { to: '/features', label: 'Features', Icon: Layers, iconClass: 'text-slate-500' },
  { to: '/how-it-works', label: 'Process', Icon: Cpu, iconClass: 'text-slate-500' },
  { to: '/faq', label: 'FAQ', Icon: HelpCircle, iconClass: 'text-slate-500' },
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
    <div className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-3 pb-1 pointer-events-none">
      <motion.nav
        initial={{ y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="pointer-events-auto max-w-6xl mx-auto rounded-2xl border border-slate-200/80 px-4 sm:px-5 py-2.5 flex items-center justify-between bg-white/80 backdrop-blur-xl shadow-lg shadow-slate-900/[0.04] relative"
      >
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <Logo />
          <BrandWordmark className="text-xl" />
        </Link>

        {/* Floating Pill Navigation with Framer Motion layoutId */}
        <div className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100/75 border border-slate-200/60">
          {navLinks.map((item) => {
            const active = isActive(item.to)
            const Icon = item.Icon
            const content = (
              <span className="relative z-10 flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold">
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-indigo-600' : item.iconClass}`} />
                <span className={active ? 'text-slate-950 font-bold' : 'text-slate-600 hover:text-slate-950'}>
                  {item.label}
                </span>
                {item.badge && (
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-black tracking-normal">
                    {item.badge}
                  </span>
                )}
              </span>
            )

            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative rounded-lg transition-colors hover:bg-white/60"
                >
                  {content}
                </a>
              )
            }

            return (
              <Link key={item.label} to={item.to} className="relative rounded-lg">
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white rounded-lg shadow-xs border border-slate-200/80"
                  />
                )}
                {content}
              </Link>
            )
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/80 text-slate-600 hover:text-slate-950 text-xs font-medium transition cursor-pointer"
            title="Quick Navigation (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-indigo-600" />
            <kbd className="text-[10px] font-mono font-bold text-slate-500">Ctrl K</kbd>
          </button>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold hover:text-indigo-600 transition px-3 py-2 rounded-xl hover:bg-indigo-50/70 border border-transparent hover:border-indigo-200/60"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-indigo-600" />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold hover:text-slate-950 transition px-2.5 py-2 rounded-xl hover:bg-slate-100"
              >
                <User className="w-3.5 h-3.5 text-slate-500" />
                <span>Profile</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-600 transition font-medium px-2.5 py-2 rounded-xl hover:bg-rose-50 cursor-pointer"
                title="Log out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-xs text-slate-700 hover:text-slate-950 transition font-semibold px-3 py-2">
                Log in
              </Link>
              <Link
                to="/signup"
                className="bg-slate-950 hover:bg-indigo-600 text-white text-xs px-4 py-2 rounded-xl font-semibold transition-all shadow-sm hover:shadow-indigo-500/20"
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
            className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:text-indigo-600 transition cursor-pointer"
            aria-label="Open Quick Navigation"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-700 hover:text-slate-950 focus:outline-none transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Animated Mobile Drawer Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute top-[calc(100%+8px)] left-0 w-full rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 px-5 py-5 lg:hidden flex flex-col gap-2 z-40 shadow-2xl"
            >
              {navLinks.map((item) => {
                const Icon = item.Icon
                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-slate-700 hover:text-slate-950 font-semibold text-sm py-2.5 px-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5"
                    >
                      <Icon className={`w-4 h-4 ${item.iconClass}`} />
                      <span>{item.label}</span>
                    </a>
                  )
                }
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={`font-semibold text-sm py-2.5 px-2 rounded-xl flex items-center justify-between ${
                      isActive(item.to)
                        ? 'bg-indigo-50 text-indigo-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.iconClass}`} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-indigo-600 text-white font-bold">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}

              <div className="border-t border-slate-100 pt-3 mt-1 flex flex-col gap-2">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="text-slate-900 font-bold py-2.5 px-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5 text-sm"
                    >
                      <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setIsOpen(false)}
                      className="text-slate-700 font-semibold py-2.5 px-2 rounded-xl hover:bg-slate-50 flex items-center gap-2.5 text-sm"
                    >
                      <User className="w-4 h-4 text-slate-500" />
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsOpen(false)
                      }}
                      className="text-left text-rose-600 font-semibold py-2.5 px-2 rounded-xl hover:bg-rose-50 cursor-pointer flex items-center gap-2.5 text-sm"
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
                      className="text-center border border-slate-200 text-slate-800 py-2.5 rounded-xl font-semibold text-sm"
                    >
                      Log in
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsOpen(false)}
                      className="text-center bg-slate-950 text-white py-2.5 rounded-xl font-semibold text-sm shadow-sm"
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
