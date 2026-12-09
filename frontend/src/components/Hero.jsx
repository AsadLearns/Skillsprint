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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/90 text-yellow-300 text-[11px] font-bold retro-badge mb-5">
            <span>★ OLD-SKOOL SPRINT CLUB // VERIFIED MASTERY</span>
          </div>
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
            <div className="surface-card rounded-2xl border-purple-500/35 bg-[#0c0717]/95 overflow-hidden shadow-2xl">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-purple-500/20 bg-purple-950/50">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></span>
                <span className="ml-3 font-mono text-[10px] text-purple-300 font-semibold">
                  skillsprint-cli — v2.4.0
                </span>
              </div>
              <div className="p-6 font-mono text-[12px] md:text-[13px] text-purple-100">
                <p className="text-purple-300/70 mb-1.5">
                  $ <span className="text-fuchsia-400 font-bold">sprint compile</span>{" "}
                  <span className="text-purple-300">--track</span> react-systems{" "}
                  <span className="text-purple-300">--tier</span> senior
                </p>
                <p className="text-emerald-400 mb-4 font-bold">
                  ✓ 4-week dependency graph resolved
                </p>

                <div className="divide-y divide-purple-500/15 border-t border-purple-500/15">
                  {weeks.map((w) => (
                    <div key={w.n} className="flex items-center gap-3 py-3">
                      <span className="text-purple-400 font-mono w-7 shrink-0">W{w.n}</span>
                      <span className={w.state === "active" ? "text-white font-bold" : "text-purple-200/75"}>
                        {w.topic}
                      </span>
                      {w.state === "done" && (
                        <span className="ml-auto text-emerald-400 shrink-0 font-bold">done ✓</span>
                      )}
                      {w.state === "active" && (
                        <span className="ml-auto flex items-center gap-2 shrink-0">
                          <span className="w-16 h-1.5 bg-purple-950 rounded-full overflow-hidden border border-purple-500/30">
                            <span className="block w-[65%] h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></span>
                          </span>
                          <span className="text-fuchsia-300 font-bold">{w.pct}%</span>
                        </span>
                      )}
                      {w.state === "locked" && (
                        <span className="ml-auto text-purple-400/50 shrink-0 font-mono">queued</span>
                      )}
                    </div>
                  ))}
                </div>

                <p className="text-purple-400 mt-4 font-mono">
                  ${" "}
                  <span aria-hidden="true" className="inline-block w-2 h-4 bg-fuchsia-400 align-middle animate-blink"></span>
                </p>
              </div>
            </div>
          )}

          {/* Floating quiz chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, type: "spring", stiffness: 260, damping: 20 }}
            className="absolute -bottom-5 -left-2 md:-left-6 rounded-2xl border border-purple-500/40 bg-[#140c28]/95 backdrop-blur-xl px-4 py-3 shadow-2xl flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="font-mono text-[10px] text-purple-300/80 uppercase tracking-wider mb-0.5">
                Runtime Evaluation
              </p>
              <p className="text-sm font-black text-emerald-400">PASSED · 92% VERIFIED</p>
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
