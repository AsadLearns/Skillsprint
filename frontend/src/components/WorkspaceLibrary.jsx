import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Library,
  Disc3,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Bookmark,
  Sparkles,
  ArrowRight,
  StickyNote,
  Copy,
  Trash2,
  Film,
  BookOpen,
  CheckCircle2,
  SkipForward,
} from "lucide-react";

const LIBRARY_BOOKS = [
  {
    id: "react",
    spine: "React Systems",
    vol: "VOL. 01",
    color: "from-purple-600 to-indigo-700",
    accent: "border-purple-300/60",
    skill: "React",
    topic: "Hooks & State",
    tagline: "Components, state & UI flow",
    summary:
      "React splits interfaces into reusable components that automatically re-render when state changes.",
    analogy:
      "Like a live scoreboard: you update the score once, and every display on screen updates itself.",
    takeaways: [
      "Keep props read-only from parent to child.",
      "Use useState for interactive UI data.",
      "Clean up timers and fetches inside useEffect.",
    ],
  },
  {
    id: "node",
    spine: "Node & APIs",
    vol: "VOL. 02",
    color: "from-fuchsia-600 to-purple-800",
    accent: "border-pink-300/60",
    skill: "Node.js",
    topic: "REST APIs & Express",
    tagline: "Fast non-blocking backend services",
    summary:
      "Node.js handles thousands of concurrent requests on one event loop using async I/O and Express middleware.",
    analogy:
      "A sharp restaurant waiter taking orders from every table without standing idle at the kitchen door.",
    takeaways: [
      "Validate request bodies before touching the DB.",
      "Return clean HTTP codes (201, 400, 401, 500).",
      "Keep secrets in environment variables.",
    ],
  },
  {
    id: "python",
    spine: "Python Core",
    vol: "VOL. 03",
    color: "from-amber-500 to-orange-700",
    accent: "border-yellow-300/60",
    skill: "Python",
    topic: "Decorators & Generators",
    tagline: "Readable automation, data & AI",
    summary:
      "Python pairs clean syntax with powerful iterators, generators, and decorators for scripts and backends.",
    analogy:
      "A generator is like a ticket dispenser: it prints one number when asked instead of printing a million upfront.",
    takeaways: [
      "Use list/dict comprehensions for clean transforms.",
      "Use 'with' blocks so files close automatically.",
      "Isolate packages with virtual environments (venv).",
    ],
  },
  {
    id: "mongo",
    spine: "MongoDB Vault",
    vol: "VOL. 04",
    color: "from-emerald-600 to-teal-800",
    accent: "border-emerald-300/60",
    skill: "MongoDB",
    topic: "Schema Design & Indexing",
    tagline: "Flexible JSON documents at scale",
    summary:
      "MongoDB stores JSON-like BSON documents and uses indexes and aggregation pipelines for instant queries.",
    analogy:
      "An indexed library catalog — jump straight to the right shelf instead of checking every book.",
    takeaways: [
      "Index fields you query often (email, userId).",
      "Embed small tightly-coupled data; reference big lists.",
      "Always paginate large result sets.",
    ],
  },
  {
    id: "devops",
    spine: "Docker & Cloud",
    vol: "VOL. 05",
    color: "from-sky-600 to-blue-800",
    accent: "border-sky-300/60",
    skill: "DevOps",
    topic: "Docker & CI/CD",
    tagline: "Ship identical builds everywhere",
    summary:
      "Docker packages code, runtime, and libraries into a portable container so dev and production match.",
    analogy:
      "Standard shipping containers — every crane and ship handles them identically regardless of cargo.",
    takeaways: [
      "Use multi-stage Dockerfiles for slim images.",
      "Expose /health endpoints for zero-downtime deploys.",
      "Automate tests & builds on every git push.",
    ],
  },
  {
    id: "aiml",
    spine: "AI & LLMs",
    vol: "VOL. 06",
    color: "from-rose-600 to-pink-800",
    accent: "border-rose-300/60",
    skill: "AI/ML",
    topic: "LLMs & Transformers",
    tagline: "Attention, RAG & reliable evals",
    summary:
      "Modern AI systems combine Transformer attention with Retrieval-Augmented Generation (RAG) for grounded answers.",
    analogy:
      "Open-book exam: RAG hands the model the exact textbook page before asking it to answer.",
    takeaways: [
      "Split data into train, validation, and test sets.",
      "Use RAG to ground responses in fresh facts.",
      "Measure precision/recall on imbalanced data.",
    ],
  },
];

const VINYL_RECORDS = [
  {
    id: "tokyo",
    title: "Midnight Tokyo Lo-Fi",
    director: "Side A · Study Reel 01",
    mood: "Warm Rhodes & Tape",
    freqs: [220, 277.18, 329.63, 415.3], // A major 7
    coverGrad: "from-purple-700 via-fuchsia-600 to-amber-400",
  },
  {
    id: "cinema",
    title: "Neon Cinema Synth",
    director: "Side B · Study Reel 02",
    mood: "Analog Pad & Pulse",
    freqs: [196, 246.94, 293.66, 369.99], // G major 7
    coverGrad: "from-indigo-700 via-purple-600 to-pink-500",
  },
  {
    id: "rain",
    title: "Rainy Library Jazz",
    director: "Side A · Study Reel 03",
    mood: "Soft Vinyl & Chords",
    freqs: [174.61, 220, 261.63, 329.63], // F major 7
    coverGrad: "from-violet-800 via-indigo-700 to-sky-500",
  },
  {
    id: "boom",
    title: "Old-Skool Tape Focus",
    director: "Side B · Study Reel 04",
    mood: "Deep Velvet Chord",
    freqs: [164.81, 196, 246.94, 293.66], // Em7
    coverGrad: "from-fuchsia-800 via-purple-700 to-yellow-500",
  },
];

export default function WorkspaceLibrary() {
  const [selectedBookId, setSelectedBookId] = useState(LIBRARY_BOOKS[0].id);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem("skillsprint_bookmarks");
      return saved ? JSON.parse(saved) : ["react"];
    } catch {
      return ["react"];
    }
  });
  const [notes, setNotes] = useState(() => {
    try {
      return (
        localStorage.getItem("skillsprint_workspace_notes") ||
        "• Review React useState & useEffect rules\n• Take a 5-question quiz after reading Vol. 01"
      );
    } catch {
      return "";
    }
  });

  // Movie / Vinyl Audio Player State
  const [recordIdx, setRecordIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);
  const oscsRef = useRef([]);

  const activeBook =
    LIBRARY_BOOKS.find((b) => b.id === selectedBookId) || LIBRARY_BOOKS[0];
  const activeRecord = VINYL_RECORDS[recordIdx];

  useEffect(() => {
    try {
      localStorage.setItem("skillsprint_bookmarks", JSON.stringify(bookmarks));
    } catch {
      // ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem("skillsprint_workspace_notes", notes);
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  const stopAudio = () => {
    oscsRef.current.forEach((o) => {
      try {
        o.stop();
        o.disconnect();
      } catch {
        // ignore
      }
    });
    oscsRef.current = [];
  };

  const startAmbientChord = (freqs, isMuted) => {
    stopAudio();
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.035;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
      gainRef.current = masterGain;

      const created = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        osc.connect(filter);
        osc.start();
        return osc;
      });
      oscsRef.current = created;
    } catch {
      // ignore Web Audio restrictions
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startAmbientChord(activeRecord.freqs, muted);
    } else {
      stopAudio();
    }
    return () => stopAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, recordIdx]);

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.value = muted ? 0 : 0.035;
    }
  }, [muted]);

  const toggleBookmark = (id) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      toast.success(exists ? "Removed from shelf bookmarks" : "Saved to shelf bookmarks");
      return next;
    });
  };

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(notes);
    toast.success("Workspace notes copied!");
  };

  const handleNextRecord = () => {
    setRecordIdx((prev) => (prev + 1) % VINYL_RECORDS.length);
  };

  const isBookmarked = bookmarks.includes(activeBook.id);

  return (
    <section
      id="workspace-library"
      className="py-14 px-6 sm:px-10 lg:px-14 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Workspace Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Your Study{" "}
              <span className="gradient-text">Workspace &amp; Library.</span>
            </h2>
            <p className="text-purple-100/80 text-base sm:text-lg mt-2 max-w-2xl">
              Pick a volume off the shelf, spin a study vinyl, take notes, and test yourself right here.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/dashboard"
              className="px-4 py-2 rounded-full bg-[#191030]/90 border border-purple-400/35 text-xs font-bold text-purple-100 hover:border-pink-400 hover:text-white transition-colors"
            >
              Open Dashboard
            </Link>
            <Link
              to="/quiz"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-xs font-bold text-white oldskool-btn"
            >
              Launch Quiz Studio →
            </Link>
          </div>
        </div>

        {/* Main Workspace Grid: Library Shelf (7 cols) + Movie Vinyl Deck & Scratchpad (5 cols) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          {/* LEFT: Interactive Library Shelf + Open Volume */}
          <div className="xl:col-span-7 flex flex-col gap-6">
            {/* Tactile Bookshelf Card */}
            <div className="poly-card oldskool-shadow p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5">
                  <Library className="w-5 h-5 text-yellow-300" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Study Bookshelf
                  </h3>
                </div>
                <span className="text-xs text-purple-200/80 font-semibold">
                  {bookmarks.length} bookmarked
                </span>
              </div>

              {/* Books Standing on the Shelf */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 px-2 pt-2 items-end">
                {LIBRARY_BOOKS.map((book) => {
                  const isSelected = book.id === selectedBookId;
                  const saved = bookmarks.includes(book.id);
                  return (
                    <motion.button
                      key={book.id}
                      type="button"
                      onClick={() => setSelectedBookId(book.id)}
                      whileHover={{ y: -8 }}
                      animate={{
                        y: isSelected ? -12 : 0,
                        scale: isSelected ? 1.04 : 1,
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className={`relative h-40 sm:h-44 rounded-t-xl rounded-b-sm bg-gradient-to-b ${book.color} border-2 ${
                        isSelected
                          ? "border-yellow-300 shadow-[0_12px_24px_rgba(250,204,21,0.3)]"
                          : `${book.accent} opacity-85 hover:opacity-100`
                      } p-2.5 flex flex-col justify-between items-center text-center cursor-pointer overflow-hidden`}
                    >
                      <span className="text-[9px] font-mono font-bold text-white/85 tracking-wider">
                        {book.vol}
                      </span>
                      <span
                        className="text-xs sm:text-sm font-extrabold text-white leading-tight px-1"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        {book.spine}
                      </span>
                      <div className="w-full flex justify-center">
                        {saved ? (
                          <Bookmark className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                        ) : (
                          <span className="w-4 h-1 rounded-full bg-white/35" />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* 3D Shelf Plank */}
              <div className="h-5 w-full rounded-xl shelf-plank border-t border-purple-300/30 mb-7" />

              {/* Open Volume Reader */}
              <div className="rounded-2xl bg-[#150d29]/90 border border-purple-400/25 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b border-purple-400/20">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-yellow-300 font-bold mb-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{activeBook.vol} · {activeBook.tagline}</span>
                    </div>
                    <h4 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {activeBook.spine}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(activeBook.id)}
                      className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                        isBookmarked
                          ? "bg-yellow-300/20 border-yellow-300 text-yellow-300"
                          : "bg-purple-950/80 border-purple-500/35 text-purple-200 hover:text-white"
                      }`}
                      title="Bookmark Volume"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-yellow-300" : ""}`} />
                    </button>
                    <Link
                      to="/quiz"
                      state={{ skill: activeBook.skill, topic: activeBook.topic }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs sm:text-sm font-bold oldskool-btn"
                    >
                      <Sparkles className="w-4 h-4 text-yellow-300" />
                      Quiz Me
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <p className="text-white/95 text-sm sm:text-base leading-relaxed mb-3">
                  {activeBook.summary}
                </p>
                <p className="text-purple-200/80 text-xs sm:text-sm leading-relaxed mb-4 px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-500/25">
                  <strong className="text-yellow-300">Analogy:</strong> {activeBook.analogy}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeBook.takeaways.map((tip, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-[#1d1238]/85 border border-purple-500/25 p-3 text-xs text-purple-100/90 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Movie / Vinyl Style Study Deck + Workspace Notes */}
          <div className="xl:col-span-5 flex flex-col gap-6">
            {/* Movie & Vinyl Turntable Card */}
            <div className="poly-card-alt oldskool-shadow p-6 sm:p-7 relative overflow-hidden">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <Film className="w-5 h-5 text-pink-400" />
                  <h3 className="text-xl font-bold text-white">
                    Cinema Vinyl Deck
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-purple-950/90 border border-pink-400/40 text-pink-200">
                  {isPlaying ? "Now Spinning" : "Ready"}
                </span>
              </div>

              {/* Turntable + Movie Sleeve Layout */}
              <div className="flex flex-col sm:flex-row items-center gap-6 mb-5">
                {/* Spinning Vinyl Record */}
                <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
                  {/* Tonearm / Needle */}
                  <div
                    className={`absolute -top-1 right-1 z-20 w-1.5 h-16 rounded-full bg-gradient-to-b from-yellow-200 to-purple-300 origin-top transition-transform duration-500 shadow-md ${
                      isPlaying ? "rotate-[24deg]" : "rotate-0"
                    }`}
                  >
                    <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-yellow-300 border-2 border-purple-950" />
                  </div>

                  {/* Vinyl Disc */}
                  <div
                    className={`w-36 h-36 rounded-full vinyl-grooves border-4 border-purple-400/35 shadow-2xl flex items-center justify-center ${
                      isPlaying ? "vinyl-spin" : "vinyl-spin-paused"
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-br ${activeRecord.coverGrad} border-2 border-white/60 flex items-center justify-center shadow-inner`}
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-[#0c0717] border border-yellow-300/80" />
                    </div>
                  </div>
                </div>

                {/* Movie Reel Track Info + Equalizer */}
                <div className="flex-1 w-full text-center sm:text-left">
                  <p className="text-xs text-yellow-300 font-semibold mb-1">
                    {activeRecord.director}
                  </p>
                  <h4 className="text-2xl font-extrabold text-white mb-1">
                    {activeRecord.title}
                  </h4>
                  <p className="text-xs text-purple-200/75 mb-4">
                    {activeRecord.mood}
                  </p>

                  {/* Animated Equalizer Bars */}
                  <div className="flex items-end justify-center sm:justify-start gap-1.5 h-6 mb-4">
                    {[14, 22, 10, 24, 16, 20, 12].map((h, i) => (
                      <span
                        key={i}
                        className={`w-1.5 rounded-full bg-gradient-to-t from-purple-500 to-yellow-300 transition-all duration-300 ${
                          isPlaying ? "animate-pulse" : "opacity-35"
                        }`}
                        style={{
                          height: isPlaying ? `${h}px` : "5px",
                          animationDelay: `${i * 0.12}s`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Player Controls */}
                  <div className="flex items-center justify-center sm:justify-start gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold oldskool-btn cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {isPlaying ? "Pause Vinyl" : "Spin Vinyl"}
                    </button>
                    <button
                      type="button"
                      onClick={handleNextRecord}
                      className="p-2.5 rounded-xl bg-[#191030] border border-purple-500/35 text-purple-200 hover:text-white cursor-pointer"
                      title="Next Record"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMuted((m) => !m)}
                      className="p-2.5 rounded-xl bg-[#191030] border border-purple-500/35 text-purple-200 hover:text-white cursor-pointer"
                      title={muted ? "Unmute" : "Mute"}
                    >
                      {muted ? <VolumeX className="w-4 h-4 text-pink-400" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Record Sleeve Selector Pills */}
              <div className="grid grid-cols-2 gap-2 pt-4 border-t border-purple-400/20">
                {VINYL_RECORDS.map((rec, idx) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => {
                      setRecordIdx(idx);
                      setIsPlaying(true);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                      idx === recordIdx
                        ? "bg-purple-600/40 border border-yellow-300/60 text-white"
                        : "bg-[#150d29]/80 border border-purple-500/20 text-purple-200/80 hover:text-white"
                    }`}
                  >
                    <Disc3 className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                    <span className="truncate">{rec.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Working Workspace Scratchpad */}
            <div className="poly-card oldskool-shadow p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <StickyNote className="w-4 h-4 text-yellow-300" />
                  <h3 className="text-lg font-bold text-white">
                    Quick Study Notes
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyNotes}
                    className="p-2 rounded-lg bg-purple-950/80 border border-purple-500/30 text-purple-200 hover:text-white cursor-pointer"
                    title="Copy Notes"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotes("")}
                    className="p-2 rounded-lg bg-purple-950/80 border border-purple-500/30 text-purple-200 hover:text-pink-300 cursor-pointer"
                    title="Clear Notes"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write quick takeaways while you read..."
                className="w-full rounded-xl bg-[#110922]/90 border border-purple-500/30 p-3.5 text-xs sm:text-sm text-purple-50 placeholder-purple-300/45 focus:outline-none focus:border-pink-400 resize-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
