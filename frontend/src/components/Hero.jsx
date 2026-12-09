import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import ThreeWelcomeCanvas from "./ThreeWelcomeCanvas"
import LivelyText from "./LivelyText"
import {
  ArrowRight,
  CheckCircle2,
  Box,
  Terminal,
  ShieldCheck,
} from "lucide-react"
import {
  GoIcon,
  RustIcon,
  ReactIcon,
  KubernetesIcon,
  PostgresIcon,
  TypeScriptIcon,
  PythonIcon,
  AiModelIcon,
} from "./TechIcons"

const weeks = [
  { n: 1, topic: "Architecture, AST & Virtual DOM", state: "done" },
  { n: 2, topic: "Concurrent Mode & State Lifecycles", state: "active", pct: 65 },
  { n: 3, topic: "Streaming SSR & Hydration Boundary", state: "locked" },
  { n: 4, topic: "Memory Profiling & Bundle Optimization", state: "locked" },
]

const skills = [
  { name: "Go Systems", Icon: GoIcon },
  { name: "Rust Core", Icon: RustIcon },
  { name: "React 19", Icon: ReactIcon },
  { name: "Kubernetes", Icon: KubernetesIcon },
  { name: "PostgreSQL", Icon: PostgresIcon },
  { name: "TypeScript", Icon: TypeScriptIcon },
  { name: "FastAPI", Icon: PythonIcon },
  { name: "LLM / RAG", Icon: AiModelIcon },
]

function Hero() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [heroMode, setHeroMode] = useState("terminal")
  const handleStart = () => navigate(user ? "/dashboard" : "/signup")

  return (
    <section className="relative overflow-hidden bg-transparent text-white">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        {/* Left: copy (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 poly-card oldskool-shadow p-7 sm:p-10"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-extrabold tracking-tight leading-[1.06] mb-6 text-white font-display">
            <LivelyText text="Learn what matters." /> <br className="hidden sm:inline" />
            <span className="gradient-text">Finish what you start.</span>
          </h1>

          <p className="text-purple-100/80 text-base md:text-lg leading-relaxed max-w-xl mb-8 font-normal">
            Pick a skill, follow a clear 4-week plan, and check your progress with short quizzes along the way.
          </p>

          <div className="flex items-center gap-3.5 flex-wrap mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStart}
              className="bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer inline-flex items-center gap-2 group oldskool-btn"
            >
              <span>Start a free sprint</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
            <Link
              to="/skills"
              className="border border-purple-500/35 bg-purple-950/60 backdrop-blur-md hover:bg-purple-900/60 hover:border-purple-400 text-purple-100 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 inline-block shadow-sm"
            >
              Browse skills
            </Link>
          </div>

          <div className="flex items-center gap-5 text-xs text-purple-200/80 font-medium flex-wrap">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Free to use
            </span>
            <span className="text-purple-500/50">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              4-week plans
            </span>
            <span className="text-purple-500/50">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
              Quick quizzes
            </span>
          </div>
        </motion.div>

        {/* Right: Interactive Stage (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-6"
        >
          {/* View Mode Switcher */}
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="font-mono text-[10px] text-purple-300/80 uppercase tracking-widest font-bold">
              Interactive Stage
            </span>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-purple-950/80 backdrop-blur-md border border-purple-500/30 shadow-sm">
              <button
                onClick={() => setHeroMode("terminal")}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  heroMode === "terminal"
                    ? "bg-purple-600 text-white shadow-xs"
                    : "text-purple-300 hover:text-white"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Live CLI
              </button>
              <button
                onClick={() => setHeroMode("3d")}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  heroMode === "3d"
                    ? "bg-purple-600 text-white shadow-xs"
                    : "text-purple-300 hover:text-white"
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                3D Topology
              </button>
            </div>
          </div>

          {heroMode === "3d" ? (
            <div className="surface-card rounded-3xl p-4 overflow-hidden shadow-2xl relative group">
              <ThreeWelcomeCanvas />
            </div>
          ) : (
            <div className="poly-card oldskool-shadow p-6 sm:p-7 overflow-hidden">
              {/* Human-Made Study Card Header */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-purple-400/20">
                <div>
                  <span className="inline-block text-[11px] font-semibold text-pink-300 mb-0.5">
                    Active Study Plan
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    React &amp; Modern UI Systems
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-600/40 border border-purple-400/40 text-purple-100">
                  Week 2 of 4
                </span>
              </div>

              {/* Clean Weekly Milestone Rows */}
              <div className="space-y-2.5">
                {weeks.map((w) => (
                  <div
                    key={w.n}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl border transition-all duration-200 ${
                      w.state === "active"
                        ? "bg-purple-600/25 border-pink-400/50 shadow-sm"
                        : "bg-[#150e28]/70 border-purple-500/20 hover:border-purple-400/40"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                        w.state === "done"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                          : w.state === "active"
                          ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white"
                          : "bg-purple-950/80 text-purple-300/70 border border-purple-500/25"
                      }`}
                    >
                      W{w.n}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm truncate ${
                          w.state === "active"
                            ? "text-white font-bold"
                            : "text-purple-100/85 font-medium"
                        }`}
                      >
                        {w.topic}
                      </p>
                    </div>
                    {w.state === "done" && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    )}
                    {w.state === "active" && (
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="w-16 h-2 bg-purple-950 rounded-full overflow-hidden border border-purple-400/30">
                          <div className="w-[65%] h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" />
                        </div>
                        <span className="text-xs font-bold text-pink-300">{w.pct}%</span>
                      </div>
                    )}
                    {w.state === "locked" && (
                      <span className="text-xs font-medium text-purple-300/60 px-2.5 py-1 rounded-full bg-purple-950/60 shrink-0">
                        Up next
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Floating quiz chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, type: "spring", stiffness: 260, damping: 20 }}
            className="hidden sm:flex absolute -bottom-5 -left-2 md:-left-6 rounded-2xl border border-purple-400/40 bg-[#140c28]/95 backdrop-blur-xl px-4 py-3 shadow-2xl items-center gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-[11px] text-purple-200/80 font-medium">
                Milestone Check
              </p>
              <p className="text-sm font-bold text-emerald-300">92% Quiz Score</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stretched Specialized Skills Ribbon */}
      <div className="border-y border-purple-500/20 bg-[#110922]/75 backdrop-blur-md py-4 relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-4 flex-wrap">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-purple-300 shrink-0 flex items-center gap-2 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-ping"></span>
            Popular Tracks:
          </span>
          <div className="flex items-center gap-2.5 flex-wrap">
            {skills.map(({ name, Icon }) => (
              <Link
                key={name}
                to="/skills"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-purple-950/70 border border-purple-500/30 text-purple-100 hover:border-fuchsia-400 hover:text-white hover:bg-purple-900/70 transition-all duration-200"
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
