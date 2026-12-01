import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import ThreeWelcomeCanvas from "./ThreeWelcomeCanvas"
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
  const [heroMode, setHeroMode] = useState("3d") // "3d" or "terminal"
  const handleStart = () => navigate(user ? "/dashboard" : "/signup")

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white/75 via-slate-50/45 to-white/75 backdrop-blur-[1px] text-slate-900">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60"></div>

      {/* Ambient background soft glow */}
      <div className="absolute top-0 right-0 w-[450px] h-[350px] bg-indigo-500/[0.08] rounded-full blur-[100px] pointer-events-none lg:w-[750px] lg:h-[450px] lg:blur-[140px]"></div>

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left: copy */}
        <div className="animate-slide-up">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight leading-[1.1] mb-5 text-slate-950 font-display">
            Learn what matters. <br className="hidden sm:inline" />
            <span className="gradient-text">Finish what you start.</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-md mb-8 font-normal">
            Pick a skill, follow a clear 4-week plan, and check your progress with short quizzes along the way.
          </p>

          <div className="flex items-center gap-3 flex-wrap mb-7">
            <button
              onClick={handleStart}
              className="bg-slate-950 hover:bg-indigo-600 text-white shadow-sm px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>Start a free sprint</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <Link
              to="/skills"
              className="border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 inline-block shadow-2xs"
            >
              Browse skills
            </Link>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500 font-medium flex-wrap">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Free to use
            </span>
            <span className="text-slate-300">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              4-week plans
            </span>
            <span className="text-slate-300">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />
              Quick quizzes
            </span>
          </div>
        </div>

        {/* Right: Interactive 3D Hologram or Terminal Mockup */}
        <div className="relative">
          <div className="animate-slide-up animation-delay-200">
            {/* View Mode Switcher */}
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                Interactive Stage
              </span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 shadow-sm">
                <button
                  onClick={() => setHeroMode("3d")}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    heroMode === "3d"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  3D Topology
                </button>
                <button
                  onClick={() => setHeroMode("terminal")}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    heroMode === "terminal"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Live CLI
                </button>
              </div>
            </div>

            {heroMode === "3d" ? (
              <div className="surface-card rounded-3xl border border-slate-200 bg-white p-4 overflow-hidden shadow-xl relative group">
                <ThreeWelcomeCanvas />
              </div>
            ) : (
              <div className="surface-card rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-800 bg-slate-900/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></span>
                  <span className="ml-3 font-mono text-[10px] text-slate-400 font-semibold">
                    skillsprint-cli — v2.4.0
                  </span>
                </div>
                <div className="p-5 font-mono text-[12px] md:text-[13px] text-slate-200">
                  <p className="text-slate-400 mb-1.5">
                    $ <span className="text-cyan-400 font-bold">sprint compile</span>{" "}
                    <span className="text-cyan-400">--track</span> react-systems{" "}
                    <span className="text-cyan-400">--tier</span> senior
                  </p>
                  <p className="text-indigo-400 mb-4 font-bold">
                    ✓ 4-week dependency graph resolved
                  </p>

                  <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                    {weeks.map((w, i) => (
                      <div
                        key={w.n}
                        className="flex items-center gap-3 py-2.5 animate-slide-up"
                        style={{ animationDelay: `${300 + i * 120}ms` }}
                      >
                        <span className="text-slate-500 font-mono w-7 shrink-0">W{w.n}</span>
                        <span className={w.state === "active" ? "text-white font-bold" : "text-slate-400"}>
                          {w.topic}
                        </span>
                        {w.state === "done" && (
                          <span className="ml-auto text-emerald-400 shrink-0 font-bold">done ✓</span>
                        )}
                        {w.state === "active" && (
                          <span className="ml-auto flex items-center gap-2 shrink-0">
                            <span className="w-16 h-1.5 bg-white/[0.1] rounded-full overflow-hidden">
                              <span className="block w-[65%] h-full bg-indigo-500 rounded-full shadow-glow-sm"></span>
                            </span>
                            <span className="text-indigo-400 font-bold">{w.pct}%</span>
                          </span>
                        )}
                        {w.state === "locked" && (
                          <span className="ml-auto text-slate-600 shrink-0 font-mono">queued</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="text-slate-500 mt-4 font-mono">
                    ${" "}
                    <span aria-hidden="true" className="inline-block w-2 h-4 bg-cyan-400 align-middle animate-blink"></span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* floating quiz chip */}
          <div className="absolute -bottom-5 -left-3 md:-left-7 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl backdrop-blur-xl animate-slide-up animation-delay-500 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <p className="font-mono text-[10px] text-slate-500 uppercase tracking-wider mb-0.5">
                Runtime Evaluation
              </p>
              <p className="text-sm font-black text-emerald-600">PASSED · 92% VERIFIED</p>
            </div>
          </div>
        </div>
      </div>

      {/* Specialized Skills Ribbon */}
      <div className="border-t border-slate-200 bg-white/90 backdrop-blur-md py-4 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4 flex-wrap md:flex-nowrap">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 shrink-0 flex items-center gap-2 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping"></span>
            Specialized Tracks:
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            {skills.map(({ name, Icon }) => (
              <Link
                key={name}
                to="/skills"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-slate-100 border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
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
