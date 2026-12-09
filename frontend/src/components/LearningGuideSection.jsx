import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Layers,
  Server,
  Database,
  Container,
  Sparkles,
} from "lucide-react";

const TRACKS = [
  {
    id: "frontend",
    label: "Frontend & React",
    icon: Layers,
    skill: "React",
    topic: "Hooks & State",
    badge: "TRACK 01 // UI ENGINE",
    plainEnglish:
      "React breaks your website into reusable Lego-like UI blocks (components) that automatically update the screen whenever their data changes.",
    analogy:
      "Think of a restaurant menu board that updates prices automatically when the kitchen changes them — you don't repaint the whole wall, only the changed item.",
    rules: [
      {
        title: "Props Flow Down",
        desc: "Parent components pass read-only settings (props) down to children; children never mutate props directly.",
      },
      {
        title: "State Drives UI",
        desc: "Use useState for data that changes over time; every state update triggers a clean re-render.",
      },
      {
        title: "Effects Sync Outside",
        desc: "Keep API fetches and timers inside useEffect with a proper dependency array to avoid infinite loops.",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    icon: Server,
    skill: "Node.js",
    topic: "REST APIs & Express",
    badge: "TRACK 02 // SERVER LOGIC",
    plainEnglish:
      "A backend API is the secure waiter between your browser and database — it checks permissions, runs business rules, and returns clean JSON.",
    analogy:
      "You (frontend) don't walk into the restaurant kitchen (database). You hand an order to the waiter (API), who verifies it and brings back your dish.",
    rules: [
      {
        title: "Stateless Requests",
        desc: "Each HTTP call carries its own auth token (JWT) so servers can scale cleanly without remembering sessions.",
      },
      {
        title: "Use Proper Status Codes",
        desc: "Return 200/201 for success, 400 for bad input, 401 for unauthenticated, and 500 only for real crashes.",
      },
      {
        title: "Validate Everything",
        desc: "Never trust client payloads — sanitize inputs and wrap async handlers with try/catch error middleware.",
      },
    ],
  },
  {
    id: "database",
    label: "Databases & NoSQL",
    icon: Database,
    skill: "MongoDB",
    topic: "Schema Design & Indexing",
    badge: "TRACK 03 // DATA LAYER",
    plainEnglish:
      "Databases store your app's permanent memory in structured tables (SQL) or flexible JSON-like documents (MongoDB) for fast lookup.",
    analogy:
      "A well-indexed library catalog: without an index card, you'd have to read every single book cover-to-cover just to find one chapter.",
    rules: [
      {
        title: "Index Hot Queries",
        desc: "Add indexes on fields you filter or sort by frequently (like email or userId) to keep queries instant.",
      },
      {
        title: "Embed vs Reference",
        desc: "Embed small data read together (e.g. quiz questions); reference large or shared records (e.g. user profiles).",
      },
      {
        title: "Paginate Large Lists",
        desc: "Never fetch an entire collection at once — always use limit and skip or cursor pagination.",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Containers",
    icon: Container,
    skill: "DevOps",
    topic: "Docker & CI/CD",
    badge: "TRACK 04 // DEPLOYMENT",
    plainEnglish:
      "Containers package your code, runtime, and dependencies into one portable box so it runs identically on your laptop and in the cloud.",
    analogy:
      "Standard shipping containers: cranes don't care whether electronics or sneakers are inside — every container fits the exact same ship and truck.",
    rules: [
      {
        title: "Keep Images Slim",
        desc: "Use multi-stage Docker builds and .dockerignore so production containers boot fast with minimal attack surface.",
      },
      {
        title: "Env Vars Over Secrets",
        desc: "Never hardcode API keys or DB URLs in git — inject them at runtime via environment variables.",
      },
      {
        title: "Automate Every Push",
        desc: "Run lint, build, and tests in CI before deploying so broken code never reaches production users.",
      },
    ],
  },
];

export default function LearningGuideSection() {
  const [activeId, setActiveId] = useState(TRACKS[0].id);
  const current = TRACKS.find((t) => t.id === activeId) || TRACKS[0];
  const ActiveIcon = current.icon;

  return (
    <section
      id="learning-guide"
      className="relative w-full py-12 md:py-16 overflow-hidden"
    >
      {/* Polymorphic Wave Curve Top Accent */}
      <div className="w-full overflow-hidden leading-none mb-6 opacity-80">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 md:h-12"
          preserveAspectRatio="none"
        >
          <path
            d="M0,28 C240,56 480,0 720,28 C960,56 1200,4 1440,28"
            stroke="url(#polyWaveGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="polyWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9333ea" stopOpacity="0.2" />
              <stop offset="0.35" stopColor="#c084fc" stopOpacity="0.85" />
              <stop offset="0.65" stopColor="#f472b6" stopOpacity="0.85" />
              <stop offset="1" stopColor="#facc15" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Human-Made Animated Pill Ribbon */}
      <div className="w-full py-3 mb-12 overflow-hidden">
        <div className="animate-ticker items-center gap-4 px-4">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1033]/85 border border-purple-400/35 text-sm font-semibold text-purple-100 shadow-sm hover:border-pink-400 hover:-translate-y-0.5 transition-all">
                <BookOpen className="w-4 h-4 text-purple-300" />
                Clear Explanations
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1033]/85 border border-yellow-300/35 text-sm font-semibold text-yellow-200 shadow-sm hover:border-yellow-300 hover:-translate-y-0.5 transition-all">
                <Lightbulb className="w-4 h-4 text-yellow-300" />
                Everyday Analogies
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1033]/85 border border-pink-400/35 text-sm font-semibold text-pink-200 shadow-sm hover:border-pink-300 hover:-translate-y-0.5 transition-all">
                <CheckCircle2 className="w-4 h-4 text-pink-300" />
                3-Rule Cheat Sheets
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1033]/85 border border-emerald-400/35 text-sm font-semibold text-emerald-200 shadow-sm hover:border-emerald-300 hover:-translate-y-0.5 transition-all">
                <Sparkles className="w-4 h-4 text-emerald-300" />
                Instant Practice Quizzes
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/90 text-yellow-300 text-xs font-bold retro-badge mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              STRUCTURED THEORY PLAYBOOK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Theory Made{" "}
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-yellow-200 bg-clip-text text-transparent">
                Crystal Clear.
              </span>
            </h2>
            <p className="text-purple-100/80 text-base sm:text-lg max-w-2xl mt-2.5">
              Zero bloated textbooks. Pick a core engineering track below to see what it is, a real-world analogy, 3 rules to remember, and test yourself in one click.
            </p>
          </div>

          {/* Track Selector Pills */}
          <div className="flex flex-wrap gap-2.5">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              const isActive = track.id === activeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white oldskool-btn"
                      : "bg-[#160f29]/85 text-purple-200 border-2 border-purple-500/30 hover:border-purple-400/70 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{track.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Polymorphic Playbook Card */}
        <div className="poly-card oldskool-shadow p-6 sm:p-8 lg:p-10">
          {/* Card Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-purple-400/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-purple-400/40 flex items-center justify-center text-pink-200">
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block text-xs font-semibold text-purple-300 mb-0.5">
                  Core Track {TRACKS.findIndex((t) => t.id === activeId) + 1} of {TRACKS.length}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {current.label}
                </h3>
              </div>
            </div>

            <Link
              to="/quiz"
              state={{ skill: current.skill, topic: current.topic }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-600/80 hover:bg-purple-500 border border-purple-300/40 text-white font-semibold text-sm transition-all shadow-md hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              Practice {current.skill}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 2-Column Structured Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left: Plain English + Real-World Analogy */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="poly-card-alt p-5 oldskool-shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-300 mb-2">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  1. What It Is (Plain English)
                </div>
                <p className="text-white/95 text-base leading-relaxed font-medium">
                  {current.plainEnglish}
                </p>
              </div>

              <div className="poly-card-alt p-5 oldskool-shadow-sm border-yellow-400/30">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-yellow-300 mb-2">
                  <Lightbulb className="w-4 h-4 text-yellow-300" />
                  2. Real-World Analogy
                </div>
                <p className="text-purple-100/90 text-sm sm:text-base leading-relaxed">
                  {current.analogy}
                </p>
              </div>
            </div>

            {/* Right: 3 Key Rules Cheat Sheet */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-pink-300">
                <CheckCircle2 className="w-4 h-4 text-pink-400" />
                3. Key Rules / Cheat Sheet
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                {current.rules.map((rule, index) => (
                  <div
                    key={rule.title}
                    className="rounded-2xl bg-[#1b1133]/85 border-2 border-purple-500/25 p-5 flex flex-col justify-between hover:border-pink-400/50 transition-colors"
                  >
                    <div>
                      <span className="inline-block font-mono text-[11px] font-black px-2.5 py-0.5 rounded-md bg-purple-900/90 text-yellow-300 border border-purple-400/30 mb-3">
                        RULE 0{index + 1}
                      </span>
                      <h4 className="text-base font-extrabold text-white mb-2">
                        {rule.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                        {rule.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
