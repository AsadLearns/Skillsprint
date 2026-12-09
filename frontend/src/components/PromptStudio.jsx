import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { useAuth } from "../context/AuthContext"
import { generateEngineeringSolution } from "../utils/solutionGenerator"
import {
  ShieldCheck,
  Globe,
  Zap,
  Lock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

const presetPrompts = [
  {
    label: "Full-Stack Web App",
    Icon: Globe,
    text: "making a full stack website with React 19, FastAPI, PostgreSQL, Redis and Docker",
  },
  {
    label: "MLOps & Data Safety",
    Icon: ShieldCheck,
    text: "making mlops and devops working to keep data safe with automated backups and AES-256 encryption",
  },
  {
    label: "Go Microservices",
    Icon: Zap,
    text: "building a high-throughput event streaming microservice architecture with Go and Apache Kafka",
  },
  {
    label: "Database Recovery",
    Icon: Lock,
    text: "designing a zero-data-loss PostgreSQL database replication and disaster recovery pipeline on Kubernetes",
  },
]

function PromptStudio({ defaultPrompt = "" }) {
  const [prompt, setPrompt] = useState(defaultPrompt || presetPrompts[0].text)
  const [isBuilding, setIsBuilding] = useState(false)
  const [solution, setSolution] = useState(() =>
    generateEngineeringSolution(defaultPrompt || presetPrompts[0].text)
  )

  const { user } = useAuth()
  const navigate = useNavigate()

  const handleBuild = (targetPrompt = prompt) => {
    if (!targetPrompt.trim()) return
    setIsBuilding(true)
    setTimeout(() => {
      const generated = generateEngineeringSolution(targetPrompt)
      setSolution(generated)
      setIsBuilding(false)
      toast.success("Sprint plan ready!")
    }, 320)
  }

  const handlePresetClick = (pText) => {
    setPrompt(pText)
    handleBuild(pText)
  }

  const handleLaunchSprint = () => {
    if (user) {
      navigate("/roadmap", {
        state: {
          customPrompt: prompt,
          customSolutionTitle: solution.title,
          autoSkill: solution.title,
        },
      })
    } else {
      navigate("/signup")
    }
  }

  const milestones = (solution.milestones || []).slice(0, 4)
  const tags = (solution.stack || []).slice(0, 5)

  return (
    <section
      id="prompt-builder"
      className="py-14 px-6 sm:px-10 lg:px-14 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Clean Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Build your own{" "}
            <span className="gradient-text">sprint plan.</span>
          </h2>
          <p className="text-purple-100/80 text-base sm:text-lg mt-2 max-w-2xl">
            Type any skill or project goal below to preview a clear 4-step plan and key tools.
          </p>
        </motion.div>

        {/* Input Card */}
        <div className="poly-card oldskool-shadow p-6 sm:p-8 mb-6">
          <div className="flex flex-wrap gap-2.5 mb-5">
            {presetPrompts.map(({ label, Icon, text }) => {
              const active = prompt === text
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handlePresetClick(text)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white oldskool-btn"
                      : "bg-[#1a1132]/85 text-purple-200 border border-purple-500/30 hover:border-purple-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleBuild()}
              placeholder="e.g. Build a React + Node.js SaaS app with Stripe..."
              className="flex-1 px-4 py-3.5 rounded-2xl bg-[#110a22]/90 border-2 border-purple-500/35 text-sm sm:text-base text-white placeholder-purple-300/45 focus:outline-none focus:border-pink-400 transition-colors"
            />
            <button
              type="button"
              onClick={() => handleBuild()}
              disabled={isBuilding}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-bold text-sm oldskool-btn cursor-pointer inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              {isBuilding ? "Building..." : "Build Plan"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Concise Output Card */}
        <div className="poly-card-alt oldskool-shadow p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-purple-400/20">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                {solution.title}
              </h3>
              <p className="text-purple-100/80 text-sm sm:text-base leading-relaxed">
                {solution.summary}
              </p>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 border border-purple-400/30 text-purple-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleLaunchSprint}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm oldskool-btn cursor-pointer inline-flex items-center gap-2"
              >
                Start This Sprint
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/quiz"
                className="px-5 py-3 rounded-2xl bg-[#1a1132]/85 border border-purple-400/35 text-purple-100 hover:border-pink-400 hover:text-white text-sm font-semibold transition-colors"
              >
                Practice Quiz
              </Link>
            </div>
          </div>

          {/* Clean 4-Step Roadmap */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#180f2e]/85 border border-purple-500/25 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-yellow-300">
                      Week {idx + 1}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-purple-400/70" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    {m.title || m.phase || `Step ${idx + 1}`}
                  </h4>
                  <p className="text-xs text-purple-200/75 leading-relaxed">
                    {m.description || m.deliverable || m.task}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PromptStudio
