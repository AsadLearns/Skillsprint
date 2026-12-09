import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast } from "sonner";
import {
  Brain,
  Sparkles,
  CheckCircle2,
  XCircle,
  Trophy,
  Zap,
  ArrowRight,
  RotateCcw,
  LayoutDashboard,
} from "lucide-react";
import api from "../services/api";
import { generateLocalQuiz, gradeLocalQuiz } from "../utils/quizFallback";
import CoolHeader from "../components/CoolHeader";

const skills = [
  "Java",
  "Python",
  "React",
  "Web Development",
  "Node.js",
  "AI/ML",
  "MongoDB",
  "DevOps",
];

const topicsBySkill = {
  Java: ["OOP & Polymorphism", "Collections & Streams", "Multithreading", "JVM & Memory"],
  Python: ["Lists & Dictionaries", "Decorators & Generators", "Asyncio", "OOP in Python"],
  React: ["Hooks & State", "useEffect & Lifecycle", "Context & State Management", "Performance"],
  "Web Development": ["HTML5 & Semantics", "CSS Flexbox & Grid", "Async JS & Promises", "REST & Fetch"],
  "Node.js": ["Event Loop", "REST APIs & Express", "Middleware & Auth", "Streams & Buffers"],
  "AI/ML": ["Supervised Learning", "Neural Networks", "Overfitting & Regularization", "LLMs & Transformers"],
  MongoDB: ["Schema Design & Indexing", "Aggregation Pipeline", "CRUD & Operators", "Transactions"],
  DevOps: ["Docker & CI/CD", "Kubernetes Basics", "Reverse Proxies & Nginx", "Monitoring & Logs"],
};

function Quiz() {
  const location = useLocation();
  const initialSkill =
    location.state?.skill && skills.includes(location.state.skill)
      ? location.state.skill
      : "React";
  const initialTopic =
    location.state?.topic || topicsBySkill[initialSkill]?.[0] || "";

  const [step, setStep] = useState("select"); // select | quiz | result
  const [skill, setSkill] = useState(initialSkill);
  const [topic, setTopic] = useState(initialTopic);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (location.state?.skill && skills.includes(location.state.skill)) {
      setSkill(location.state.skill);
      setTopic(
        location.state.topic || topicsBySkill[location.state.skill]?.[0] || ""
      );
    }
  }, [location.state]);

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    const activeTopic = topic || `${skill} Fundamentals`;
    try {
      const res = await api.post(
        "/quiz/generate",
        {
          skill,
          topic: activeTopic,
          count,
        },
        { timeout: 9000 }
      );
      if (res.data?.questions?.length > 0) {
        setQuiz(res.data);
        setAnswers({});
        setCurrent(0);
        setStep("quiz");
        toast.success(`Generated ${res.data.questions.length} ${skill} questions!`);
      } else {
        throw new Error("Empty quiz payload");
      }
    } catch {
      const localQuiz = generateLocalQuiz(skill, activeTopic, count);
      setQuiz(localQuiz);
      setAnswers({});
      setCurrent(0);
      setStep("quiz");
      toast.success(`Generated ${localQuiz.questions.length} ${skill} questions!`);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (option) => {
    setAnswers((prev) => ({ ...prev, [current]: option }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    const answerArray = quiz.questions.map((_, i) => answers[i] || "");
    if (quiz.isLocal) {
      const graded = gradeLocalQuiz(quiz, answerArray);
      setResult(graded);
      setStep("result");
      setLoading(false);
      toast.success(`Quiz graded! Score: ${graded.percentage}%`);
      return;
    }

    try {
      const res = await api.put(`/quiz/${quiz._id}/submit`, {
        answers: answerArray,
      });
      setResult(res.data);
      setStep("result");
      toast.success(`Quiz graded! Score: ${res.data.percentage}%`);
    } catch {
      const graded = gradeLocalQuiz(quiz, answerArray);
      setResult(graded);
      setStep("result");
      toast.success(`Quiz graded! Score: ${graded.percentage}%`);
    } finally {
      setLoading(false);
    }
  };

  const resetQuiz = () => {
    setStep("select");
    setQuiz(null);
    setResult(null);
    setAnswers({});
    setError("");
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-transparent text-white relative overflow-hidden">
      <CoolHeader activePage="quiz" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 relative z-10">
        <div className="max-w-4xl mx-auto">
          {step === "select" && (
            <div>
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/90 text-yellow-300 text-xs font-bold retro-badge mb-4">
                  <Brain className="w-3.5 h-3.5" />
                  AI MILESTONE VERIFICATION
                </div>
                <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3 font-display">
                  SkillSprint{" "}
                  <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-yellow-200 bg-clip-text text-transparent">
                    Quiz Studio
                  </span>
                </h1>
                <p className="text-purple-100/80 font-medium text-base sm:text-lg max-w-xl mx-auto">
                  Lock in what you learned. Pick a skill, target a topic, and test yourself with instant explanations.
                </p>
              </div>

              {error && (
                <div className="mb-6 rounded-2xl bg-red-950/85 border-2 border-red-400/50 text-red-100 text-sm px-5 py-3.5 font-medium oldskool-shadow-sm">
                  {error}
                </div>
              )}

              <div className="poly-card oldskool-shadow p-6 sm:p-8 lg:p-10">
                {/* Skill Selector */}
                <div className="mb-7">
                  <label className="block text-xs font-mono font-bold uppercase tracking-widest text-yellow-300 mb-3">
                    01 // Select Engineering Track
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {skills.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          setSkill(s);
                          setTopic(topicsBySkill[s]?.[0] || "");
                        }}
                        className={`py-3 px-4 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                          skill === s
                            ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white oldskool-btn"
                            : "bg-[#191030]/85 text-purple-200 border-2 border-purple-500/25 hover:border-purple-400/60 hover:text-white"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Topic Selector */}
                <div className="mb-7">
                  <label className="block text-xs font-mono font-bold uppercase tracking-widest text-pink-300 mb-3">
                    02 // Select Focus Topic
                  </label>
                  <div className="flex flex-wrap gap-2.5 mb-3">
                    {(topicsBySkill[skill] || []).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          topic === t
                            ? "bg-purple-600 text-white border-2 border-yellow-300/70 oldskool-shadow-sm"
                            : "bg-[#1a1132]/80 text-purple-200 border border-purple-500/30 hover:border-purple-400"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Or type any custom topic..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#120b24]/90 border-2 border-purple-500/35 text-sm text-white placeholder-purple-300/45 focus:outline-none focus:border-pink-400 transition-colors"
                  />
                </div>

                {/* Question Count */}
                <div className="mb-8">
                  <label className="block text-xs font-mono font-bold uppercase tracking-widest text-purple-300 mb-3">
                    03 // Number of Questions
                  </label>
                  <div className="grid grid-cols-3 gap-3 max-w-sm">
                    {[5, 7, 10].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCount(n)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-black transition-all cursor-pointer ${
                          count === n
                            ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white oldskool-btn"
                            : "bg-[#191030]/85 text-purple-200 border-2 border-purple-500/25 hover:border-purple-400"
                        }`}
                      >
                        {n} Qs
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 text-white font-black text-base tracking-wide oldskool-btn disabled:opacity-60 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Zap className="w-5 h-5 animate-pulse text-yellow-300" />
                      Generating Your {skill} Quiz...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-yellow-300" />
                      Generate {skill} Quiz ({count} Questions)
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === "quiz" && quiz && (
            <div>
              {/* Quiz Progress Header */}
              <div className="poly-card-alt oldskool-shadow-sm p-5 mb-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-yellow-300">
                      {quiz.skill} // {quiz.topic}
                    </span>
                    <h2 className="text-lg sm:text-xl font-black text-white">
                      Question {current + 1} of {quiz.questions.length}
                    </h2>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-xl bg-purple-950/90 border border-purple-400/40 font-mono text-xs font-bold text-purple-200">
                    {answeredCount}/{quiz.questions.length} answered
                  </span>
                </div>
                <div className="w-full bg-purple-950/90 h-2.5 rounded-full overflow-hidden border border-purple-500/30">
                  <div
                    className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      width: `${((current + 1) / quiz.questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Active Question Card */}
              <div className="poly-card oldskool-shadow p-6 sm:p-8 lg:p-10 mb-6">
                <p className="text-xl sm:text-2xl font-bold text-white leading-snug mb-7">
                  {quiz.questions[current].question}
                </p>

                <div className="space-y-3.5">
                  {quiz.questions[current].options.map((opt, idx) => {
                    const selected = answers[current] === opt;
                    const letter = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelect(opt)}
                        className={`w-full text-left px-5 py-4 rounded-2xl border-2 text-sm sm:text-base transition-all flex items-center gap-3.5 cursor-pointer ${
                          selected
                            ? "bg-gradient-to-r from-purple-600/90 to-pink-600/80 border-yellow-300 text-white font-bold oldskool-shadow-sm"
                            : "bg-[#170f2e]/85 border-purple-500/30 text-purple-100 hover:border-purple-400 hover:bg-[#221642]"
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-black shrink-0 ${
                            selected
                              ? "bg-yellow-300 text-purple-950"
                              : "bg-purple-950 text-purple-300 border border-purple-500/40"
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <div className="mb-4 rounded-xl bg-red-950/85 border border-red-400/50 text-red-100 text-sm px-4 py-3">
                  {error}
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                  disabled={current === 0}
                  className="px-5 py-3 rounded-xl bg-[#191030]/90 border-2 border-purple-500/35 text-sm font-bold text-purple-200 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  ← Previous
                </button>

                <div className="flex gap-1.5 flex-wrap justify-center">
                  {quiz.questions.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrent(i)}
                      className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                        i === current
                          ? "bg-pink-500 text-white border-2 border-yellow-300"
                          : answers[i]
                          ? "bg-purple-700 text-white border border-purple-400"
                          : "bg-purple-950/80 text-purple-300 border border-purple-500/30"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                {current < quiz.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrent((c) => c + 1)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold oldskool-btn cursor-pointer"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-sm font-black oldskool-btn cursor-pointer disabled:opacity-60"
                  >
                    {loading ? "Grading..." : "Submit Quiz ✓"}
                  </button>
                )}
              </div>
            </div>
          )}

          {step === "result" && result && (
            <div>
              {/* Score Hero Card */}
              <div className="poly-card oldskool-shadow p-8 sm:p-10 text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 text-yellow-300 oldskool-shadow-sm mb-4">
                  <Trophy className="w-8 h-8" />
                </div>
                <div
                  className={`text-5xl sm:text-6xl font-black mb-2 ${
                    result.percentage >= 70
                      ? "text-emerald-400"
                      : result.percentage >= 50
                      ? "text-yellow-300"
                      : "text-pink-400"
                  }`}
                >
                  {result.percentage}%
                </div>
                <div className="text-white font-extrabold text-xl mb-1">
                  {result.score} out of {result.totalQuestions} correct
                </div>
                <p className="text-purple-200/80 text-sm mb-7 max-w-md mx-auto">
                  {result.percentage >= 70
                    ? "Strong mastery! You nailed the core concepts of this topic."
                    : result.percentage >= 50
                    ? "Solid start! Review the explanations below and try one more sprint."
                    : "Great practice run! Read the breakdowns below to lock in every rule."}
                </p>

                <div className="flex flex-wrap gap-3.5 justify-center">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold oldskool-btn cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Take Another Quiz
                  </button>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1a1132]/90 border-2 border-purple-400/40 text-purple-100 text-sm font-bold hover:border-pink-400 hover:text-white transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Back to Dashboard
                  </Link>
                </div>
              </div>

              {/* Answer Breakdown */}
              <div className="space-y-4">
                {result.questions.map((q, i) => {
                  const isCorrect = q.userAnswer === q.correctAnswer;
                  return (
                    <div
                      key={i}
                      className={`poly-card-alt oldskool-shadow-sm p-5 sm:p-6 border-2 ${
                        isCorrect
                          ? "border-emerald-400/50"
                          : "border-pink-500/50"
                      }`}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                        )}
                        <p className="font-bold text-white text-sm sm:text-base">
                          {i + 1}. {q.question}
                        </p>
                      </div>

                      <div className="pl-8 space-y-1 text-xs sm:text-sm">
                        <p
                          className={
                            isCorrect
                              ? "text-emerald-300 font-semibold"
                              : "text-pink-300 font-semibold"
                          }
                        >
                          Your answer: {q.userAnswer || "Not answered"}
                        </p>
                        {!isCorrect && (
                          <p className="text-emerald-300 font-semibold">
                            Correct answer: {q.correctAnswer}
                          </p>
                        )}
                        {q.explanation && (
                          <p className="text-purple-200/80 pt-1 leading-relaxed">
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
