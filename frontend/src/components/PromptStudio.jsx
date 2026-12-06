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
      className="py-16 md:py-20 px-6 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200/80 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] bg-cyan-50/90 border border-cyan-200 text-cyan-800 mb-3 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              <span>PROMPT-TO-EXECUTION STUDIO</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-950 tracking-tight font-display">
              Describe what you want. <br className="hidden sm:inline" />
              <span className="gradient-text">Ship the architecture.</span>
            </h2>
          </div>
          <p className="text-slate-600 text-sm md:text-base max-w-md font-normal">
            Type any engineering goal — get a complete system topology, security controls, starter code files, and weekly milestones.
          </p>
        </motion.div>

        {/* Prompt Input & Execution Controller Card */}
        <div className="surface-card rounded-3xl p-5 md:p-7 mb-10">
          {/* Preset Prompts Row */}
          <div className="mb-4">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-2.5 font-bold">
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
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                        : "bg-white/90 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-indigo-300"
                    }`}
                  >
                    <PresetIcon className={`w-3.5 h-3.5 ${active ? "text-white" : "text-indigo-600"}`} />
                    <span>{p.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interactive Input Form */}
          <div className="relative mb-4">
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 focus-within:bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
              <Terminal className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Build a full-stack app with React 19, FastAPI, PostgreSQL, and Docker..."
                rows={2}
                className="w-full bg-transparent text-slate-900 placeholder-slate-400 font-mono text-xs md:text-sm focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-4 text-xs font-mono text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Security Guard
              </span>
              <span className="hidden md:inline text-slate-300">·</span>
              <span className="hidden md:flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                Multi-File Output
              </span>
              <span className="hidden md:inline text-slate-300">·</span>
              <span className="hidden md:flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                4-Week Sprint
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleBuild()}
              disabled={isCompiling}
              className="bg-slate-950 hover:bg-indigo-600 disabled:opacity-50 text-white font-semibold text-xs px-6 py-3.5 rounded-xl shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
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

          {/* Compilation Terminal Output Progress */}
          <AnimatePresence>
            {isCompiling && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-hidden"
              >
                <div className="flex items-center gap-2 text-cyan-400 mb-2 font-bold text-[11px] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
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
            {/* Top Workspace Header Bar */}
            <div className="p-6 md:p-8 bg-slate-50/70 border-b border-slate-200/80">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider border bg-emerald-50 text-emerald-700 border-emerald-200">
                      {solution.badge}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                      {solution.spec}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-950 tracking-tight font-display">
                    {solution.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm mt-1 max-w-2xl leading-relaxed">
                    {solution.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleLaunchSprint}
                    className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Launch as Sprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* Tag Chips */}
              <div className="flex items-center gap-1.5 flex-wrap pt-2">
                {solution.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Animated Navigation Tabs */}
            <div className="flex items-center gap-1 p-2 border-b border-slate-200/80 bg-slate-100/70 overflow-x-auto no-scrollbar font-mono text-xs">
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
                        className="absolute inset-0 bg-white rounded-xl shadow-xs border border-slate-200/80"
                      />
                    )}
                    <Icon
                      className={`w-3.5 h-3.5 relative z-10 ${
                        active ? "text-indigo-600" : "text-slate-400"
                      }`}
                    />
                    <span
                      className={`relative z-10 ${
                        active ? "text-slate-950 font-bold" : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Animated Tab Panels */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {/* Tab 1: Architecture Topology */}
                {activeTab === "architecture" && (
                  <div className="p-6 md:p-8 bg-white/80">
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 mb-1">
                          Topological Service Boundaries
                        </h4>
                        <p className="text-slate-600 text-xs">
                          End-to-end execution flow resolved for this prompt.
                        </p>
                      </div>
                      <span className="font-mono text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 font-bold">
                        SYSTEM HEALTH: PRODUCTION-READY
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 mb-8">
                      {solution.topology.map((node, i) => (
                        <div
                          key={node.step}
                          className="p-4 rounded-2xl border border-slate-200 bg-slate-50/80 flex flex-col justify-between relative group hover:border-indigo-300 hover:bg-white transition-all shadow-2xs"
                        >
                          <div>
                            <div className="flex items-center justify-between font-mono text-[10px] mb-2.5">
                              <span className="text-indigo-600 font-bold">STAGE {node.step}</span>
                              <span className="text-emerald-700 font-bold text-[9px] bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                                {node.status}
                              </span>
                            </div>
                            <h5 className="font-bold text-slate-900 text-sm mb-1.5">{node.name}</h5>
                            <p className="text-slate-600 text-xs leading-relaxed">{node.role}</p>
                          </div>

                          {i < solution.topology.length - 1 && (
                            <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-slate-400 font-bold">
                              →
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Lightbulb className="w-4 h-4 text-indigo-600 shrink-0" />
                        <span>Ready to inspect the live codebase generated for this topology?</span>
                      </div>
                      <button
                        onClick={() => setActiveTab("code")}
                        className="text-indigo-600 hover:text-indigo-800 font-bold cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>View Code Artifacts ({solution.files.length} files)</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Tab 2: Data Safety & Security Matrix */}
                {activeTab === "security" && (
                  <div className="p-6 md:p-8 bg-white/80">
                    <div className="mb-6">
                      <span className="text-[11px] font-mono text-emerald-700 uppercase tracking-widest font-bold block mb-1">
                        DATA SAFETY &amp; DISASTER RECOVERY
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 font-display">
                        Cryptographic Data Protection Controls
                      </h4>
                      <p className="text-slate-600 text-xs mt-1">
                        Enforces strict data safety standards: zero unencrypted storage, continuous WAL backups, and tamper-evident logging.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {solution.dataSafety.map((sec, i) => (
                        <div
                          key={i}
                          className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-2xs"
                        >
                          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-emerald-700 font-bold">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            <span>{sec.protocol}</span>
                          </div>
                          <h5 className="font-bold text-slate-900 text-base mb-1.5">{sec.title}</h5>
                          <p className="text-slate-600 text-xs leading-relaxed">{sec.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between flex-wrap gap-3 font-mono text-xs text-emerald-800">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                        <span className="font-semibold">
                          STANDARDS: SOC-2 TYPE II · HIPAA / PCI-DSS COMPLIANT ENCRYPTION ENVELOPES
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
                        className="text-emerald-900 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-lg border border-emerald-300 font-bold cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Inspect Security Code</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Tab 3: Code Artifacts */}
                {activeTab === "code" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
                    <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/90 p-4 font-mono text-xs">
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-3 px-2">
                        GENERATED ARTIFACTS
                      </div>
                      <div className="space-y-1">
                        {solution.files.map((file, idx) => (
                          <button
                            key={file.path}
                            onClick={() => setActiveFileIndex(idx)}
                            className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                              activeFileIndex === idx
                                ? "bg-white border border-slate-200 text-indigo-700 font-bold shadow-xs"
                                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <FileCode2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">{file.name}</span>
                            </div>
                            <span className="text-[9px] text-slate-500 uppercase font-mono shrink-0 ml-2">
                              {file.language}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200 px-2 text-[11px] text-slate-600">
                        <p className="font-semibold text-slate-800 mb-1">Target Path:</p>
                        <p className="text-indigo-600 font-mono text-[10px] break-all">
                          {solution.files[activeFileIndex].path}
                        </p>
                        <p className="text-slate-500 text-[10px] mt-2">
                          {solution.files[activeFileIndex].desc}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 bg-slate-950 flex flex-col justify-between">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 font-mono text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold">{solution.files[activeFileIndex].name}</span>
                          <span className="text-slate-600">|</span>
                          <span className="text-[10px] text-slate-400">{solution.files[activeFileIndex].path}</span>
                        </div>

                        <button
                          onClick={() =>
                            handleCopy(solution.files[activeFileIndex].content, "file_" + activeFileIndex)
                          }
                          className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 text-[11px] font-mono font-bold flex items-center gap-1.5 transition cursor-pointer"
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

                      <pre className="p-5 font-mono text-xs leading-relaxed text-slate-100 overflow-x-auto select-text max-h-[460px]">
                        <code>{solution.files[activeFileIndex].content}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {/* Tab 4: Terminal CLI Commands */}
                {activeTab === "cli" && (
                  <div className="p-6 md:p-8 bg-white/80">
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 mb-1">
                          Terminal Execution Commands
                        </h4>
                        <p className="text-slate-600 text-xs">
                          Execute these commands in your shell to run this architecture locally.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          const allCmds = solution.cliCommands.map((c) => c.cmd).join("\n")
                          handleCopy(allCmds, "all_cli")
                        }}
                        className="font-mono text-xs font-bold px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 hover:bg-slate-200 cursor-pointer shadow-2xs inline-flex items-center gap-1.5"
                      >
                        {copiedKey === "all_cli" ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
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
                          className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-3 group hover:border-slate-300"
                        >
                          <div className="flex items-start md:items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center font-bold text-[10px] shrink-0">
                              {c.step}
                            </span>
                            <div>
                              <div className="text-slate-950 font-bold text-xs select-all bg-white px-2.5 py-1 rounded-lg border border-slate-200 inline-block">
                                $ {c.cmd}
                              </div>
                              <div className="text-[11px] text-slate-600 mt-1">{c.desc}</div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleCopy(c.cmd, "cli_" + c.step)}
                            className="self-end md:self-auto px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] shrink-0 cursor-pointer inline-flex items-center gap-1"
                          >
                            {copiedKey === "cli_" + c.step ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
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

                {/* Tab 5: Weekly Milestones */}
                {activeTab === "milestones" && (
                  <div className="p-6 md:p-8 bg-white/80">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 mb-1">
                          Execution &amp; Learning Roadmap
                        </h4>
                        <p className="text-slate-600 text-xs">
                          Step-by-step weekly milestone timeline to build and master this system.
                        </p>
                      </div>
                      <button
                        onClick={handleLaunchSprint}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                      >
                        <span>Open in Roadmap Tracker</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {solution.milestones.map((m) => (
                        <div
                          key={m.week}
                          className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 flex flex-col justify-between shadow-2xs"
                        >
                          <div>
                            <div className="flex items-center justify-between font-mono text-[10px] text-indigo-600 font-bold mb-2">
                              <span>WEEK {m.week}</span>
                              <span className="text-slate-500">PHASE MILESTONE</span>
                            </div>
                            <h5 className="font-bold text-slate-900 text-sm mb-2">{m.topic}</h5>
                          </div>

                          <div className="border-t border-slate-200 pt-3 mt-3 text-xs font-mono text-slate-600">
                            <span className="text-emerald-700 font-bold">Deliverable: </span>
                            <span>{m.deliverable}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Footer Callout */}
            <div className="px-6 py-4 bg-slate-50/90 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-600">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span>Want to test your recall on this stack? Take a quick verification quiz.</span>
              </span>
              <button
                onClick={() => navigate(user ? "/quiz" : "/signup")}
                className="text-indigo-600 hover:text-indigo-800 font-bold cursor-pointer inline-flex items-center gap-1"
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
