import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  Search,
  Sparkles,
  Compass,
  Layers,
  Cpu,
  HelpCircle,
  LayoutDashboard,
  User,
  ShieldCheck,
  Terminal,
  ArrowRight,
  X,
  Home,
} from 'lucide-react'

export default function CommandPalette({ isOpen, onClose, onOpenCompliance }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const navigate = useNavigate()
  const { user } = useAuth()

  const items = useMemo(() => {
    const baseItems = [
      {
        id: 'home',
        title: 'Home & 3D Topology',
        subtitle: 'Landing page & interactive 3D sprint overview',
        icon: Home,
        tag: 'Page',
        action: () => navigate('/'),
      },
      {
        id: 'builder',
        title: 'AI Prompt-to-Execution Builder',
        subtitle: 'Describe an architecture and synthesize a full blueprint',
        icon: Terminal,
        tag: 'AI Tool',
        action: () => navigate('/builder'),
      },
      {
        id: 'skills',
        title: 'Engineering Skills Catalog',
        subtitle: 'Browse React, Go, Rust, Kubernetes, AI/ML, Python sprints',
        icon: Compass,
        tag: 'Catalog',
        action: () => navigate('/skills'),
      },
      {
        id: 'features',
        title: 'Platform Capabilities & Features',
        subtitle: 'Explore roadmaps, quizzes, Sprinty AI, and certificates',
        icon: Layers,
        tag: 'Page',
        action: () => navigate('/features'),
      },
      {
        id: 'process',
        title: 'Architecture & Process',
        subtitle: 'See how SkillSprint structures 4-week mastery sprints',
        icon: Cpu,
        tag: 'Page',
        action: () => navigate('/how-it-works'),
      },
      {
        id: 'faq',
        title: 'Frequently Asked Questions',
        subtitle: 'Answers on curriculum, certificates, and free access',
        icon: HelpCircle,
        tag: 'Help',
        action: () => navigate('/faq'),
      },
      {
        id: 'compliance',
        title: 'Trust, DPDP Act & E-Mandate Compliance',
        subtitle: 'View data privacy, zero keylogging, and consumer rights',
        icon: ShieldCheck,
        tag: 'Legal',
        action: () => {
          if (onOpenCompliance) {
            onOpenCompliance()
          } else {
            window.dispatchEvent(new CustomEvent('skillsprint:open-compliance'))
          }
        },
      },
    ]

    if (user) {
      baseItems.unshift(
        {
          id: 'dashboard',
          title: 'My Engineering Dashboard',
          subtitle: 'View active sprints, streaks, and launch new roadmaps',
          icon: LayoutDashboard,
          tag: 'Workspace',
          action: () => navigate('/dashboard'),
        },
        {
          id: 'profile',
          title: 'Profile, Certificates & Privacy',
          subtitle: 'Manage account, view earned certificates, or erase data',
          icon: User,
          tag: 'Account',
          action: () => navigate('/profile'),
        }
      )
    } else {
      baseItems.unshift({
        id: 'signup',
        title: 'Start Your First Sprint (Free)',
        subtitle: 'Create an account and generate your first AI roadmap',
        icon: Sparkles,
        tag: 'Action',
        action: () => navigate('/signup'),
      })
    }

    return baseItems
  }, [navigate, user, onOpenCompliance])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
    )
  }, [items, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query, isOpen])

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      return
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        filtered[selectedIndex].action()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filtered, selectedIndex, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-10">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100">
          <Search className="w-5 h-5 text-indigo-600 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, skills, AI builder, or settings..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent font-medium"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching commands for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const active = idx === selectedIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.action()
                    onClose()
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left transition cursor-pointer ${
                    active
                      ? 'bg-indigo-50 border border-indigo-200/80'
                      : 'border border-transparent hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                        active
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                      {item.tag}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        active ? 'text-indigo-600 translate-x-0.5' : 'text-slate-300'
                      }`}
                    />
                  </div>
                </button>
              )
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span className="text-indigo-600 font-bold">SkillSprint Quick Nav</span>
        </div>
      </div>
    </div>
  )
}
