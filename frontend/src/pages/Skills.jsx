import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Search,
  Clock,
  ArrowRight,
  Sparkles,
  Layers,
  Terminal,
  Cpu,
  Database,
  Cloud,
} from "lucide-react";
import {
  ReactIcon,
  PythonIcon,
  TypeScriptIcon,
  RustIcon,
  GoIcon,
  DockerIcon,
  NodeIcon,
  PostgresIcon,
  KubernetesIcon,
  AiModelIcon,
} from "../components/TechIcons";

const SKILLS_CATALOG = [
  {
    name: "React 19 & Concurrent UI",
    category: "Frontend",
    level: "Intermediate",
    duration: "4 Weeks",
    Icon: ReactIcon,
    topics: ["Virtual DOM & Fiber", "Hooks & State", "Streaming SSR", "Performance"],
    description:
      "Master modern React architecture, concurrent rendering, custom hooks, and production bundle optimization.",
  },
  {
    name: "TypeScript Systems",
    category: "Frontend",
    level: "Intermediate",
    duration: "4 Weeks",
    Icon: TypeScriptIcon,
    topics: ["Generics & Inference", "Discriminated Unions", "Utility Types", "API Contracts"],
    description:
      "Write rock-solid, end-to-end type-safe web applications with advanced TypeScript patterns.",
  },
  {
    name: "Node.js & Express APIs",
    category: "Backend",
    level: "Intermediate",
    duration: "4 Weeks",
    Icon: NodeIcon,
    topics: ["Event Loop & Streams", "JWT Auth & Security", "REST Architecture", "Rate Limiting"],
    description:
      "Design high-throughput backend services, authentication pipelines, and resilient REST APIs.",
  },
  {
    name: "Python & FastAPI",
    category: "Backend",
    level: "Beginner",
    duration: "4 Weeks",
    Icon: PythonIcon,
    topics: ["AsyncIO", "Pydantic Schemas", "Dependency Injection", "Testing"],
    description:
      "Build ultra-fast Python microservices with automatic OpenAPI docs and async database access.",
  },
  {
    name: "AI / ML & LLM Engineering",
    category: "AI & Data",
    level: "Advanced",
    duration: "4 Weeks",
    Icon: AiModelIcon,
    topics: ["RAG Pipelines", "Vector Embeddings", "Prompt Engineering", "Eval Rubrics"],
    description:
      "Architect production AI agents, retrieval-augmented generation workflows, and automated evaluations.",
  },
  {
    name: "PostgreSQL & Data Modeling",
    category: "AI & Data",
    level: "Intermediate",
    duration: "4 Weeks",
    Icon: PostgresIcon,
    topics: ["Indexing & B-Trees", "Query Plans", "Transactions & ACID", "Migrations"],
    description:
      "Optimize relational schemas, eliminate N+1 bottlenecks, and master SQL performance tuning.",
  },
  {
    name: "Docker & Containerization",
    category: "Cloud & DevOps",
    level: "Beginner",
    duration: "4 Weeks",
    Icon: DockerIcon,
    topics: ["Multi-Stage Builds", "Compose Networks", "Image Security", "CI/CD Pipelines"],
    description:
      "Package, ship, and isolate production services reliably across development and cloud environments.",
  },
  {
    name: "Kubernetes Orchestration",
    category: "Cloud & DevOps",
    level: "Advanced",
    duration: "4 Weeks",
    Icon: KubernetesIcon,
    topics: ["Pods & Deployments", "Ingress & TLS", "Autoscaling HPA", "Helm Charts"],
    description:
      "Operate resilient container clusters with zero-downtime rollouts, health probes, and observability.",
  },
  {
    name: "Go Distributed Systems",
    category: "Systems",
    level: "Advanced",
    duration: "4 Weeks",
    Icon: GoIcon,
    topics: ["Goroutines & Channels", "gRPC Services", "Context Cancellation", "Profiling"],
    description:
      "Engineer concurrent network services, worker pools, and low-latency CLI/backend tooling in Go.",
  },
  {
    name: "Rust Core & Memory Safety",
    category: "Systems",
    level: "Advanced",
    duration: "4 Weeks",
    Icon: RustIcon,
    topics: ["Ownership & Lifetimes", "Traits & Zero-Cost", "Tokio Async", "FFI & WASM"],
    description:
      "Build memory-safe, blazing-fast systems software without garbage collection pauses.",
  },
];

const CATEGORIES = [
  { id: "All", label: "All Tracks", icon: Layers },
  { id: "Frontend", label: "Frontend", icon: Sparkles },
  { id: "Backend", label: "Backend", icon: Terminal },
  { id: "AI & Data", label: "AI & Data", icon: Database },
  { id: "Cloud & DevOps", label: "Cloud & DevOps", icon: Cloud },
  { id: "Systems", label: "Systems", icon: Cpu },
];

const levelBadge = {
  Beginner: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  Intermediate: "bg-purple-500/20 text-purple-200 border-purple-400/35",
  Advanced: "bg-pink-500/15 text-pink-300 border-pink-400/30",
};

function Skills() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredSkills = useMemo(() => {
    return SKILLS_CATALOG.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.topics.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [search, category]);

  const handleLaunch = () => {
    navigate(user ? "/dashboard" : "/signup");
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-white">
      <Navbar />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] bg-purple-950/80 border border-purple-500/35 text-purple-200 mb-4 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            <span>Curated Engineering Tracks</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight font-display mb-4">
            Choose Your <span className="gradient-text">Mastery Sprint</span>
          </h1>
          <p className="text-purple-200/80 text-base md:text-lg font-normal">
            Pick any track to get a clear 4-week plan and quick quizzes.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="surface-card rounded-2xl p-4 mb-8 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-purple-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills, frameworks, or topics (e.g., React, RAG, Docker, Go)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0b0716]/90 border border-purple-500/30 text-sm text-white placeholder:text-purple-300/40 focus:outline-none focus:border-fuchsia-400 transition"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map(({ id, label, icon: CatIcon }) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    active
                      ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white border-purple-400 shadow-sm"
                      : "bg-purple-950/60 text-purple-200 border-purple-500/30 hover:bg-purple-900/60 hover:text-white"
                  }`}
                >
                  <CatIcon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredSkills.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center">
            <p className="text-purple-200 font-semibold mb-3">
              No tracks matched &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="text-xs font-bold text-fuchsia-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSkills.map((skill) => {
              const SkillIcon = skill.Icon;
              return (
                <div
                  key={skill.name}
                  onClick={handleLaunch}
                  className="surface-card group rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <SkillIcon className="w-7 h-7" />
                      </div>
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          levelBadge[skill.level] || levelBadge.Intermediate
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors font-display mb-2">
                      {skill.name}
                    </h2>

                    <p className="text-xs text-purple-200/75 leading-relaxed mb-4">
                      {skill.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {skill.topics.map((topic) => (
                        <span
                          key={topic}
                          className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-purple-950/80 text-purple-200 border border-purple-500/25"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-purple-500/20 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-300/80 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-fuchsia-400" />
                      {skill.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-fuchsia-300 group-hover:translate-x-0.5 transition-transform">
                      Start Sprint <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Skills;
