import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import LivelyText from "./LivelyText"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

const TRACK_PREVIEWS = {
  React: {
    title: "React & Modern UI",
    topic: "Hooks & State",
    weeks: [
      { n: 1, topic: "Components, JSX & Props", state: "done" },
      { n: 2, topic: "useState, useEffect & Forms", state: "active", pct: 65 },
      { n: 3, topic: "Routing & API Integration", state: "locked" },
      { n: 4, topic: "Performance & Deployment", state: "locked" },
    ],
  },
  Python: {
    title: "Python & Backend Logic",
    topic: "Lists & Dictionaries",
    weeks: [
      { n: 1, topic: "Syntax, Loops & Functions", state: "done" },
      { n: 2, topic: "Lists, Dicts & File I/O", state: "active", pct: 60 },
      { n: 3, topic: "OOP, Decorators & Async", state: "locked" },
      { n: 4, topic: "FastAPI & Testing", state: "locked" },
    ],
  },
  "Node.js": {
    title: "Node.js & REST APIs",
    topic: "REST APIs & Express",
    weeks: [
      { n: 1, topic: "Event Loop & Modules", state: "done" },
      { n: 2, topic: "Express Routes & Middleware", state: "active", pct: 70 },
      { n: 3, topic: "JWT Auth & MongoDB", state: "locked" },
      { n: 4, topic: "Error Handling & Scaling", state: "locked" },
    ],
  },
  DevOps: {
    title: "DevOps & Containers",
    topic: "Docker & CI/CD",
    weeks: [
      { n: 1, topic: "Linux Shell & Networking", state: "done" },
      { n: 2, topic: "Dockerfiles & Compose", state: "active", pct: 55 },
      { n: 3, topic: "GitHub Actions CI/CD", state: "locked" },
      { n: 4, topic: "Cloud Deploy & Monitoring", state: "locked" },
    ],
  },
}

const TRACK_KEYS = Object.keys(TRACK_PREVIEWS)

function Hero() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [selectedTrack, setSelectedTrack] = useState("React")
  const handleStart = () => navigate(user ? "/dashboard" : "/signup")

  const currentTrack = TRACK_PREVIEWS[selectedTrack]

  return (
    <section className="relative overflow-hidden bg-transparent text-white">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        {/* Left: Hero Copy (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 poly-card oldskool-shadow p-7 sm:p-10"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-extrabold tracking-tight leading-[1.08] mb-6 text-white font-display">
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

        {/* Right: Interactive Track Preview (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-6"
        >
          {/* Useful Quick Track Switcher */}
          <div className="flex items-center justify-end mb-3">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#160e2a]/85 backdrop-blur-md border border-purple-400/30 shadow-sm">
              {TRACK_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedTrack(key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedTrack === key
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-sm"
                      : "text-purple-200 hover:text-white"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="poly-card oldskool-shadow p-6 sm:p-7 overflow-hidden">
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-purple-400/20">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {currentTrack.title}
              </h3>
              <Link
                to="/quiz"
                state={{ skill: selectedTrack, topic: currentTrack.topic }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-purple-600/80 hover:bg-purple-500 border border-purple-300/40 text-white transition-all shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                Quick Quiz
              </Link>
            </div>

            <div className="space-y-2.5">
              {currentTrack.weeks.map((w) => (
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
                        <div
                          className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                          style={{ width: `${w.pct}%` }}
                        />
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
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
