import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "sonner"
import { useAuth } from "../context/AuthContext"
import { generateEngineeringSolution } from "../utils/solutionGenerator"
import {
  ShieldCheck,
  Globe,
  Zap,
  Lock,
  Network,
  FileCode2,
  Terminal,
  Clock,
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  Lightbulb,
} from "lucide-react"

const presetPrompts = [
  {
    label: "MLOps & Data Safety",
    Icon: ShieldCheck,
    text: "making mlops and devops working to keep data safe with automated backups and AES-256 encryption",
  },
  {
    label: "Full-Stack Web App",
    Icon: Globe,
    text: "making a full stack website with React 19, FastAPI, PostgreSQL, Redis and Docker",
  },
  {
    label: "Distributed Go & Kafka",
    Icon: Zap,
    text: "building a high-throughput event streaming microservice architecture with Go and Apache Kafka",
  },
  {
    label: "Zero-Loss DB Recovery",
    Icon: Lock,
    text: "designing a zero-data-loss PostgreSQL database replication and disaster recovery pipeline on Kubernetes",
  },
]

function PromptStudio({ defaultPrompt = "" }) {
  const [prompt, setPrompt] = useState(defaultPrompt || presetPrompts[0].text)
  const [activeTab, setActiveTab] = useState("architecture")
  const [activeFileIndex, setActiveFileIndex] = useState(0)
  const [copiedKey, setCopiedKey] = useState("")
  const [isCompiling, setIsCompiling] = useState(false)
  const [compileStep, setCompileStep] = useState(0)
  const [solution, setSolution] = useState(() =>
    generateEngineeringSolution(defaultPrompt || presetPrompts[0].text)
  )

  const { user } = useAuth()
  const navigate = useNavigate()

  const compileSteps = [
    "Ingesting natural language prompt & specifications...",
    "Resolving component topology & service boundaries...",
    "Synthesizing data safety & cryptographic protection protocols...",
    "Compiling production code artifacts & CI/CD deployment manifests...",
    "Finalizing execution blueprint & milestone deliverables.",
  ]

  const handleBuild = (targetPrompt = prompt) => {
    if (!targetPrompt.trim()) return
    setIsCompiling(true)
    setCompileStep(0)

    let current = 0
    const interval = setInterval(() => {
      current++
      if (current < compileSteps.length) {
        setCompileStep(current)
      } else {
        clearInterval(interval)
        setIsCompiling(false)
        const generated = generateEngineeringSolution(targetPrompt)
        setSolution(generated)
        setActiveFileIndex(0)
        setActiveTab("architecture")
        toast.success("Blueprint compiled successfully!")
      }
    }, 240)
  }

  const handlePresetClick = (pText) => {
    setPrompt(pText)
    handleBuild(pText)
  }

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    toast.success("Copied to clipboard")
    setTimeout(() => setCopiedKey(""), 2200)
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

  const tabs = [
    { id: "architecture", label: "Architecture", Icon: Network },
    { id: "security", label: "Data Safety", Icon: Lock },
    { id: "code", label: `Code (${solution.files.length})`, Icon: FileCode2 },
    { id: "cli", label: `Terminal (${solution.cliCommands.length})`, Icon: Terminal },
    { id: "milestones", label: `Milestones (${solution.milestones.length})`, Icon: Clock },
  ]

  return (
    <section
      id="prompt-builder"
      className="py-16 px-6 sm:px-10 lg:px-14 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-purple-500/25 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] bg-purple-950/80 border border-purple-500/35 text-purple-200 mb-3 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>PROMPT-TO-EXECUTION STUDIO</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-display">
              Describe what you want.{" "}
              <span className="gradient-text">Build it fast.</span>
            </h2>
          </div>
          <p className="text-purple-200/75 text-sm md:text-base max-w-md font-normal">
            Type any goal — get clean architecture, starter files, terminal commands, and a 4-week plan.
          </p>
        </motion.div>

        {/* Prompt Input & Execution Controller Card */}
        <div className="surface-card rounded-3xl p-5 md:p-7 mb-8">
          <div className="mb-4">
            <span className="text-[11px] font-mono text-purple-300/80 uppercase tracking-wider block mb-2.5 font-bold">
              Quick Templates
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {presetPrompts.map((p) => {
                const PresetIcon = p.Icon
                const active = prompt === p.text
                return (
                  <button
                    key={p.label}
                    onClick={() => handlePresetClick(p.text)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                      active
                        ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 border-purple-400 text-white shadow-sm"
                        : "bg-purple-950/60 border-purple-500/30 text-purple-200 hover:bg-purple-900/60 hover:text-white"
                    }`}
                  >
                    <PresetIcon className={`w-3.5 h-3.5 ${active ? "text-white" : "text-fuchsia-400"}`} />
                    <span>{p.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative mb-4">
            <div className="flex items-start gap-3 rounded-2xl border border-purple-500/30 bg-[#0b0716]/90 p-4 focus-within:border-fuchsia-400 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
              <Terminal className="w-4 h-4 text-fuchsia-400 shrink-0 mt-1" />
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Build a full-stack app with React 19, FastAPI, PostgreSQL, and Docker..."
                rows={2}
                className="w-full bg-transparent text-white placeholder-purple-300/40 font-mono text-xs md:text-sm focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-4 text-xs font-mono text-purple-200/75 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Security Guard
              </span>
              <span className="hidden md:inline text-purple-500/40">·</span>
              <span className="hidden md:flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-fuchsia-400"></span>
                Multi-File Output
              </span>
              <span className="hidden md:inline text-purple-500/40">·</span>
              <span className="hidden md:flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                4-Week Sprint
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleBuild()}
              disabled={isCompiling}
              className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isCompiling ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Compiling Solution...</span>
                </>
              ) : (
                <>
                  <span>Build Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>

          <AnimatePresence>
            {isCompiling && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 p-4 rounded-2xl bg-[#07040e] border border-purple-500/30 font-mono text-xs text-purple-200 overflow-hidden"
              >
                <div className="flex items-center gap-2 text-fuchsia-400 mb-2 font-bold text-[11px] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping"></span>
                  <span>ENGINE RUNTIME: COMPILING SPECIFICATION</span>
                </div>
                <p className="text-emerald-400 flex items-center gap-2">
                  <span>&gt;</span>
                  <span>{compileSteps[compileStep]}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Generated Solution Studio Canvas */}
        {solution && (
          <div className="surface-card rounded-3xl overflow-hidden">
            <div className="p-6 md:p-8 bg-purple-950/40 border-b border-purple-500/20">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider border bg-emerald-500/15 text-emerald-300 border-emerald-400/30">
                      {solution.badge}
                    </span>
                    <span className="font-mono text-[10px] text-purple-300/80 uppercase tracking-widest font-semibold">
                      {solution.spec}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-display">
                    {solution.title}
                  </h3>
                  <p className="text-purple-200/80 text-xs md:text-sm mt-1 max-w-3xl leading-relaxed">
                    {solution.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleLaunchSprint}
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Launch as Sprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap pt-2">
                {solution.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-purple-950/80 text-purple-200 border border-purple-500/30"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Animated Navigation Tabs */}
            <div className="flex items-center gap-1 p-2 border-b border-purple-500/20 bg-[#0d081a]/90 overflow-x-auto no-scrollbar font-mono text-xs">
              {tabs.map(({ id, label, Icon }) => {
                const active = activeTab === id
                return (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-colors cursor-pointer"
                  >
                    {active && (
                      <motion.span
                        layoutId="promptStudioActiveTab"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-purple-600/35 rounded-xl border border-purple-400/40"
                      />
                    )}
                    <Icon
                      className={`w-3.5 h-3.5 relative z-10 ${
                        active ? "text-fuchsia-300" : "text-purple-400/70"
                      }`}
                    />
                    <span
                      className={`relative z-10 ${
                        active ? "text-white font-bold" : "text-purple-200/75 hover:text-white"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {activeTab === "architecture" && (
                  <div className="p-6 md:p-8 bg-transparent">
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                      <div>
                        <h4 className="text-base font-bold text-white mb-1">
                          Topological Service Boundaries
                        </h4>
                        <p className="text-purple-200/70 text-xs">
                          End-to-end execution flow resolved for this prompt.
                        </p>
                      </div>
                      <span className="font-mono text-[10px] text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-lg border border-emerald-400/30 font-bold">
                        SYSTEM HEALTH: PRODUCTION-READY
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 mb-8">
                      {solution.topology.map((node, i) => (
                        <div
                          key={node.step}
                          className="p-4 rounded-2xl border border-purple-500/25 bg-purple-950/45 flex flex-col justify-between relative group hover:border-fuchsia-400/60 hover:bg-purple-900/40 transition-all"
                        >
                          <div>
                            <div className="flex items-center justify-between font-mono text-[10px] mb-2.5">
                              <span className="text-fuchsia-400 font-bold">STAGE {node.step}</span>
                              <span className="text-emerald-300 font-bold text-[9px] bg-emerald-500/15 border border-emerald-400/30 px-1.5 py-0.5 rounded">
                                {node.status}
                              </span>
                            </div>
                            <h5 className="font-bold text-white text-sm mb-1.5">{node.name}</h5>
                            <p className="text-purple-200/75 text-xs leading-relaxed">{node.role}</p>
                          </div>

                          {i < solution.topology.length - 1 && (
                            <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-purple-400 font-bold">
                              →
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-purple-950/60 border border-purple-500/25 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                      <div className="flex items-center gap-2 text-purple-100">
                        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Ready to inspect the live codebase generated for this topology?</span>
                      </div>
                      <button
                        onClick={() => setActiveTab("code")}
                        className="text-fuchsia-300 hover:text-white font-bold cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>View Code Artifacts ({solution.files.length} files)</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "security" && (
                  <div className="p-6 md:p-8 bg-transparent">
                    <div className="mb-6">
                      <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest font-bold block mb-1">
                        DATA SAFETY &amp; DISASTER RECOVERY
                      </span>
                      <h4 className="text-lg font-bold text-white font-display">
                        Cryptographic Data Protection Controls
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {solution.dataSafety.map((sec, i) => (
                        <div
                          key={i}
                          className="p-5 rounded-2xl border border-purple-500/25 bg-purple-950/45"
                        >
                          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-emerald-400 font-bold">
                            <ShieldCheck className="w-4 h-4" />
                            <span>{sec.protocol}</span>
                          </div>
                          <h5 className="font-bold text-white text-base mb-1.5">{sec.title}</h5>
                          <p className="text-purple-200/75 text-xs leading-relaxed">{sec.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-between flex-wrap gap-3 font-mono text-xs text-emerald-300">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="font-semibold">
                          STANDARDS: SOC-2 TYPE II · HIPAA / PCI-DSS COMPLIANT ENCRYPTION
                        </span>
                      </span>
                      <button
                        onClick={() => {
                          setActiveTab("code")
                          const secFileIdx = solution.files.findIndex(
                            (f) => f.name.includes("encryption") || f.name.includes("backup")
                          )
                          if (secFileIdx !== -1) setActiveFileIndex(secFileIdx)
                        }}
                        className="text-emerald-200 bg-emerald-500/20 hover:bg-emerald-500/30 px-3 py-1.5 rounded-lg border border-emerald-400/40 font-bold cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Inspect Security Code</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === "code" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
                    <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-purple-500/20 bg-[#0d081a] p-4 font-mono text-xs">
                      <div className="text-[10px] text-purple-300/70 uppercase tracking-wider font-bold mb-3 px-2">
                        GENERATED ARTIFACTS
                      </div>
                      <div className="space-y-1">
                        {solution.files.map((file, idx) => (
                          <button
                            key={file.path}
                            onClick={() => setActiveFileIndex(idx)}
                            className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                              activeFileIndex === idx
                                ? "bg-purple-600/35 border border-purple-400/40 text-white font-bold"
                                : "text-purple-200/75 hover:text-white hover:bg-purple-900/30"
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <FileCode2 className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                              <span className="truncate">{file.name}</span>
                            </div>
                            <span className="text-[9px] text-purple-300/70 uppercase font-mono shrink-0 ml-2">
                              {file.language}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t border-purple-500/20 px-2 text-[11px] text-purple-200/75">
                        <p className="font-semibold text-white mb-1">Target Path:</p>
                        <p className="text-fuchsia-300 font-mono text-[10px] break-all">
                          {solution.files[activeFileIndex].path}
                        </p>
                        <p className="text-purple-300/70 text-[10px] mt-2">
                          {solution.files[activeFileIndex].desc}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 bg-[#07040e] flex flex-col justify-between">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f091d] border-b border-purple-500/20 font-mono text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold">{solution.files[activeFileIndex].name}</span>
                          <span className="text-purple-500/50">|</span>
                          <span className="text-[10px] text-purple-300/70">{solution.files[activeFileIndex].path}</span>
                        </div>

                        <button
                          onClick={() =>
                            handleCopy(solution.files[activeFileIndex].content, "file_" + activeFileIndex)
                          }
                          className="px-3 py-1 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 border border-purple-400/40 text-purple-100 text-[11px] font-mono font-bold flex items-center gap-1.5 transition cursor-pointer"
                        >
                          {copiedKey === "file_" + activeFileIndex ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400 font-bold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy File</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="p-5 font-mono text-xs leading-relaxed text-purple-100 overflow-x-auto select-text max-h-[460px]">
                        <code>{solution.files[activeFileIndex].content}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {activeTab === "cli" && (
                  <div className="p-6 md:p-8 bg-transparent">
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                      <div>
                        <h4 className="text-base font-bold text-white mb-1">
                          Terminal Execution Commands
                        </h4>
                        <p className="text-purple-200/70 text-xs">
                          Execute these commands in your shell to run this architecture locally.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          const allCmds = solution.cliCommands.map((c) => c.cmd).join("\n")
                          handleCopy(allCmds, "all_cli")
                        }}
                        className="font-mono text-xs font-bold px-3.5 py-1.5 rounded-xl bg-purple-950/70 border border-purple-500/30 text-purple-100 hover:bg-purple-900/70 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        {copiedKey === "all_cli" ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>All Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy All Commands</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-3 font-mono text-xs">
                      {solution.cliCommands.map((c) => (
                        <div
                          key={c.step}
                          className="p-4 rounded-2xl border border-purple-500/25 bg-purple-950/45 flex flex-col md:flex-row md:items-center justify-between gap-3"
                        >
                          <div className="flex items-start md:items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-purple-600/40 text-purple-100 border border-purple-400/40 flex items-center justify-center font-bold text-[10px] shrink-0">
                              {c.step}
                            </span>
                            <div>
                              <div className="text-white font-bold text-xs select-all bg-[#07040e] px-2.5 py-1 rounded-lg border border-purple-500/30 inline-block">
                                $ {c.cmd}
                              </div>
                              <div className="text-[11px] text-purple-200/75 mt-1">{c.desc}</div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleCopy(c.cmd, "cli_" + c.step)}
                            className="self-end md:self-auto px-3 py-1.5 rounded-lg bg-purple-950/80 hover:bg-purple-900 border border-purple-500/30 text-purple-100 text-[10px] shrink-0 cursor-pointer inline-flex items-center gap-1"
                          >
                            {copiedKey === "cli_" + c.step ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "milestones" && (
                  <div className="p-6 md:p-8 bg-transparent">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div>
                        <h4 className="text-base font-bold text-white mb-1">
                          Execution &amp; Learning Roadmap
                        </h4>
                        <p className="text-purple-200/70 text-xs">
                          Step-by-step weekly milestone timeline to build and master this system.
                        </p>
                      </div>
                      <button
                        onClick={handleLaunchSprint}
                        className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-pink-500 text-white font-mono text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>Open in Roadmap Tracker</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {solution.milestones.map((m) => (
                        <div
                          key={m.week}
                          className="p-5 rounded-2xl border border-purple-500/25 bg-purple-950/45 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between font-mono text-[10px] text-fuchsia-400 font-bold mb-2">
                              <span>WEEK {m.week}</span>
                              <span className="text-purple-300/70">PHASE MILESTONE</span>
                            </div>
                            <h5 className="font-bold text-white text-sm mb-2">{m.topic}</h5>
                          </div>

                          <div className="border-t border-purple-500/20 pt-3 mt-3 text-xs font-mono text-purple-200/80">
                            <span className="text-emerald-400 font-bold">Deliverable: </span>
                            <span>{m.deliverable}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="px-6 py-4 bg-[#0d081a]/90 border-t border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-purple-200/80">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-fuchsia-400" />
                <span>Want to test your recall on this stack? Take a quick verification quiz.</span>
              </span>
              <button
                onClick={() => navigate(user ? "/quiz" : "/signup")}
                className="text-fuchsia-300 hover:text-white font-bold cursor-pointer inline-flex items-center gap-1"
              >
                <span>Launch Verification Quiz</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default PromptStudio
