import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import ChatBot from '../components/ChatBot'
import CoolHeader from '../components/CoolHeader'
import AnimatedCounter from '../components/AnimatedCounter'
import {
  Map,
  Zap,
  TrendingUp,
  Target,
  LayoutGrid,
  Brain,
  ArrowRight,
  Sparkles,
  Rocket,
  Award,
  Palette,
  Smartphone,
  Server,
  Bot,
  Code2,
  Terminal,
  CheckCircle2,
  Clock,
} from 'lucide-react'

const skillColors = {
  'Java': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Python': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'React': 'bg-cyan-50 text-cyan-700 border border-cyan-200',
  'Web Development': 'bg-violet-50 text-violet-700 border border-violet-200',
  'Node.js': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'AI/ML': 'bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200',
  'MongoDB': 'bg-teal-50 text-teal-700 border border-teal-200',
  'DevOps': 'bg-rose-50 text-rose-700 border border-rose-200',
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [roadmaps, setRoadmaps] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [generatingDemo, setGeneratingDemo] = useState(false)

  const getSuggestedSkill = (interest) => {
    const lower = interest.toLowerCase()
    if (lower.includes('web') || lower.includes('frontend') || lower.includes('javascript') || lower.includes('react')) return 'Web Development'
    if (lower.includes('mobile') || lower.includes('android') || lower.includes('ios') || lower.includes('java')) return 'Java'
    if (lower.includes('backend') || lower.includes('server') || lower.includes('api') || lower.includes('node') || lower.includes('python')) return 'Python'
    if (lower.includes('ai') || lower.includes('ml') || lower.includes('machine learning')) return 'AI/ML'
    if (lower.includes('devops') || lower.includes('cloud') || lower.includes('docker') || lower.includes('kubernetes')) return 'DevOps'
    if (lower.includes('data') || lower.includes('database') || lower.includes('mongodb')) return 'MongoDB'
    return 'Web Development'
  }

  // Onboarding Sprint Finder States
  const [finderStep, setFinderStep] = useState(1) // 1: Build, 2: Language, 3: Recommendation
  const [finderBuild, setFinderBuild] = useState('')
  const [finderLang, setFinderLang] = useState('')
  const [finderResult, setFinderResult] = useState(null)

  const handleFinderSelectBuild = (choice) => {
    setFinderBuild(choice)
    if (choice === 'devops') {
      setFinderResult({
        skill: 'DevOps',
        level: 'Advanced',
        explanation: 'Since you want to build automation pipelines and cloud environments, DevOps is your perfect sprint!',
      })
      setFinderStep(3)
    } else {
      setFinderStep(2)
    }
  }

  const handleFinderSelectLang = (lang) => {
    setFinderLang(lang)
    let recommendedSkill = 'Web Development'
    let recommendedLevel = 'Beginner'
    let explanation = ''

    if (finderBuild === 'web') {
      recommendedSkill = 'React'
      recommendedLevel = 'Intermediate'
      explanation = 'Since you want to build interactive web apps using JavaScript/React, this sprint will teach you frontend state management and API integrations!'
    } else if (finderBuild === 'mobile') {
      recommendedSkill = 'Java'
      recommendedLevel = 'Intermediate'
      explanation = 'Since you want to write mobile applications, learning Java OOP foundations and mobile layout structures is the perfect route.'
    } else if (finderBuild === 'backend') {
      if (lang === 'js') {
        recommendedSkill = 'Node.js'
        recommendedLevel = 'Intermediate'
        explanation = 'Since you want to build server APIs in JavaScript, Node.js and Express is the best back-end roadmap for you!'
      } else if (lang === 'py') {
        recommendedSkill = 'Python'
        recommendedLevel = 'Intermediate'
        explanation = 'Since you want to build server backends with Python, learning Python structures and scripting is your best starting sprint!'
      } else {
        recommendedSkill = 'Java'
        recommendedLevel = 'Advanced'
        explanation = 'Since you want to build enterprise backend systems, Java databases and servers is your recommended path!'
      }
    } else if (finderBuild === 'ai') {
      recommendedSkill = 'AI/ML'
      recommendedLevel = 'Advanced'
      explanation = 'Since you want to train AI and ML models with Python, this advanced AI/ML foundations sprint is the exact path you need!'
    }

    setFinderResult({ skill: recommendedSkill, level: recommendedLevel, explanation })
    setFinderStep(3)
  }

  const handleFinderReset = () => {
    setFinderStep(1)
    setFinderBuild('')
    setFinderLang('')
    setFinderResult(null)
  }

  const [slowLoad, setSlowLoad] = useState(false)

  useEffect(() => {
    fetchData()
    const t = setTimeout(() => setSlowLoad(true), 4000)
    const safetyTimer = setTimeout(() => setLoading(false), 5000)
    return () => {
      clearTimeout(t)
      clearTimeout(safetyTimer)
    }
  }, [])

  const handleStartCuratedTrack = async (skill, level, duration) => {
    setGeneratingDemo(true)
    try {
      const res = await api.post('/roadmap/generate', { skill, level, duration })
      await fetchData()
      navigate('/roadmap', { state: { autoLoadRoadmapId: res.data.roadmap._id } })
    } catch (err) {
      console.error(err)
    } finally {
      setGeneratingDemo(false)
    }
  }

  const fetchData = async () => {
    try {
      const [rm, qz] = await Promise.all([
        api.get('/roadmap'),
        api.get('/quiz'),
      ])
      setRoadmaps(rm.data.roadmaps || [])
      setQuizzes(qz.data.quizzes || [])
    } catch (err) {
      console.error(err)
      setRoadmaps([])
      setQuizzes([])
    } finally {
      setLoading(false)
    }
  }

  const safeRoadmaps = Array.isArray(roadmaps) ? roadmaps : []
  const safeQuizzes = Array.isArray(quizzes) ? quizzes : []

  const totalProgress = safeRoadmaps.length
    ? Math.round(safeRoadmaps.reduce((s, r) => s + (r?.progress || 0), 0) / safeRoadmaps.length)
    : 0
  const completedWeeks = safeRoadmaps.reduce(
    (s, r) => s + (Array.isArray(r?.weeks) ? r.weeks.filter((w) => w?.completed).length : 0),
    0
  )
  const completedQuizzes = safeQuizzes.filter((q) => q?.completed)
  const avgQuizScore = completedQuizzes.length
    ? Math.round(completedQuizzes.reduce((s, q) => s + (q?.score || 0), 0) / completedQuizzes.length)
    : 0

  const tabs = [
    { id: 'overview', label: 'Overview', Icon: LayoutGrid },
    { id: 'roadmaps', label: 'Roadmaps', Icon: Map },
    { id: 'quizzes', label: 'Quizzes', Icon: Brain },
  ]

  const stats = [
    {
      label: 'Active Tracks',
      rawVal: safeRoadmaps.length,
      suffix: '',
      color: 'text-cyan-700',
      iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-200',
      Icon: Map,
      delay: 'animation-delay-100',
    },
    {
      label: 'Weeks Done',
      rawVal: completedWeeks,
      suffix: '',
      color: 'text-indigo-700',
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      Icon: Zap,
      delay: 'animation-delay-200',
    },
    {
      label: 'Avg Progress',
      rawVal: totalProgress,
      suffix: '%',
      color: 'text-slate-900',
      iconBg: 'bg-slate-100 text-slate-700 border-slate-200',
      Icon: TrendingUp,
      delay: 'animation-delay-300',
    },
    {
      label: 'Quiz Accuracy',
      rawVal: avgQuizScore,
      suffix: '%',
      color: 'text-emerald-700',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      Icon: Target,
      delay: 'animation-delay-500',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50/55 text-slate-900 relative overflow-hidden">
      <CoolHeader activePage="dashboard" />

      <div className="max-w-6xl mx-auto px-6 py-10 relative z-10">
        {/* Header section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-8 animate-slide-up">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-mono text-[10px] font-bold uppercase tracking-wider mb-2.5 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"></span>
              COMMAND CENTER · ACTIVE WORKSPACE
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-950 tracking-tight font-display">
              Ready to sprint, <span className="gradient-text">{user?.name}</span>
            </h1>
            <p className="text-slate-600 mt-1.5 font-medium text-sm md:text-base">
              Your active engineering tracks, milestone evaluations, and skill telemetry in one workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-3 rounded-2xl shadow-sm cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all duration-300 group text-left shrink-0"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-black text-base shadow-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {user?.name}
              </p>
              <p className="text-[11px] font-mono font-bold text-indigo-600 uppercase tracking-wider">
                {user?.title || 'Engineer Pro'}
              </p>
            </div>
          </button>
        </div>

        {/* Stats Grid — Clean 4-column wireframe with zero truncation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => {
            const StatIcon = s.Icon
            return (
              <div
                key={s.label}
                className={`surface-card rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:border-indigo-300 hover:shadow-md border border-slate-200/90 bg-white shadow-sm animate-slide-up ${s.delay}`}
              >
                <div
                  className={`${s.iconBg} w-12 h-12 rounded-xl border flex items-center justify-center shrink-0`}
                >
                  <StatIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                    {s.label}
                  </p>
                  <p className={`text-2xl font-black mt-0.5 leading-none ${s.color}`}>
                    <AnimatedCounter value={s.rawVal} suffix={s.suffix} />
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Navigation Switch + Quick Actions Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs self-start">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  activeTab === id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/roadmap')}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-xs cursor-pointer"
            >
              <Map className="w-3.5 h-3.5" />
              <span>New Roadmap</span>
            </button>
            <button
              onClick={() => navigate('/quiz')}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-xs cursor-pointer"
            >
              <Brain className="w-3.5 h-3.5 text-indigo-600" />
              <span>Take Quiz</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-600 font-bold animate-pulse text-xs font-mono uppercase tracking-widest">
              Retrieving your telemetry...
            </p>
            {slowLoad && (
              <p className="text-slate-500 text-xs mt-3 max-w-xs leading-relaxed inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                The server is waking up — this can take up to a minute.
              </p>
            )}
          </div>
        ) : (
          <div className="fade-up space-y-6">
            {/* Interest-based suggestion */}
            {user?.interest && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-extrabold text-slate-950 text-lg tracking-tight font-heading flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    Recommended for your interest
                  </h2>
                  <p className="text-slate-600 text-sm mt-1">
                    Based on <span className="font-semibold text-slate-900">{user.interest}</span>, try starting{' '}
                    <span className="font-bold text-indigo-600">{getSuggestedSkill(user.interest)}</span>.
                  </p>
                </div>
                <div className="flex gap-2.5 shrink-0">
                  <button
                    onClick={() => navigate('/roadmap')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition"
                  >
                    Explore roadmaps
                  </button>
                  <button
                    onClick={() => handleStartCuratedTrack(getSuggestedSkill(user.interest), 'Beginner', 4)}
                    className="bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 font-semibold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer"
                  >
                    Launch Sprint
                  </button>
                </div>
              </div>
            )}

            {/* Overview tab — Balanced 12-column Bento Wireframe */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Active Roadmaps (7 cols) */}
                <div className="lg:col-span-7 surface-card rounded-3xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
                          <Map className="w-4 h-4" />
                        </div>
                        <h2 className="font-extrabold text-slate-950 text-lg tracking-tight font-heading">
                          Active Roadmaps
                        </h2>
                      </div>
                      <button
                        onClick={() => navigate('/roadmap')}
                        className="text-xs font-mono font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>View all</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {safeRoadmaps.length === 0 ? (
                      <div className="bg-slate-50/90 border border-dashed border-slate-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-indigo-600 shrink-0">
                            <Map className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-slate-900 font-bold text-sm">No roadmap tracks yet</p>
                            <p className="text-slate-500 text-xs">Build a 4-week AI curriculum in seconds.</p>
                          </div>
                        </div>
                        <button
                          onClick={() => navigate('/roadmap')}
                          className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs px-4 py-2.5 rounded-xl font-bold cursor-pointer transition shadow-sm inline-flex items-center gap-1.5 shrink-0"
                        >
                          <span>Generate roadmap</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {safeRoadmaps.slice(0, 3).map((r) => (
                          <div
                            key={r._id}
                            onClick={() => navigate('/roadmap', { state: { autoLoadRoadmapId: r._id } })}
                            className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/40 border border-slate-200 hover:border-indigo-300 cursor-pointer transition-all duration-200"
                          >
                            <div
                              className={`w-11 h-11 rounded-xl ${
                                skillColors[r.skill] || 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                              } flex items-center justify-center font-black text-sm shrink-0`}
                            >
                              {r.skill.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="font-bold text-slate-900 text-sm truncate">{r.skill}</span>
                                <span className="text-xs font-mono font-black text-indigo-600">{r.progress}%</span>
                              </div>
                              <div className="bg-slate-200/70 rounded-full h-2 overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-indigo-600 to-cyan-500 h-2 rounded-full transition-all duration-500"
                                  style={{ width: `${r.progress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Recent Quizzes (5 cols) */}
                <div className="lg:col-span-5 surface-card rounded-3xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-600">
                          <Brain className="w-4 h-4" />
                        </div>
                        <h2 className="font-extrabold text-slate-950 text-lg tracking-tight font-heading">
                          Recent Quizzes
                        </h2>
                      </div>
                      <button
                        onClick={() => navigate('/quiz')}
                        className="text-xs font-mono font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Take quiz</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {safeQuizzes.length === 0 ? (
                      <div className="bg-slate-50/90 border border-dashed border-slate-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-violet-600 shrink-0">
                            <Brain className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-slate-900 font-bold text-sm">No quiz logs yet</p>
                            <p className="text-slate-500 text-xs">Test your concepts with milestone checks.</p>
                          </div>
                        </div>
                        <button
                          onClick={() => navigate('/quiz')}
                          className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs px-4 py-2.5 rounded-xl font-bold transition cursor-pointer shadow-xs inline-flex items-center gap-1.5 shrink-0"
                        >
                          <span>Start quiz</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {safeQuizzes.slice(0, 4).map((q) => (
                          <div
                            key={q._id}
                            onClick={() => navigate('/quiz', { state: { resumeQuiz: q } })}
                            className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/40 border border-slate-200 hover:border-indigo-300 cursor-pointer transition-all duration-200"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-9 h-9 bg-violet-50 border border-violet-200 text-violet-600 rounded-xl flex items-center justify-center shrink-0">
                                <Brain className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="font-bold text-slate-900 text-sm leading-tight truncate">{q.topic}</p>
                                <p className="text-[11px] font-mono text-slate-500 mt-0.5">{q.skill}</p>
                              </div>
                            </div>
                            <div
                              className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border shrink-0 ${
                                q.score >= 80
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : q.score >= 50
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : q.completed
                                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                                  : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                              }`}
                            >
                              {q.completed ? `${q.score}%` : 'Resume'}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Accelerated Sprinting Banner (12 cols) */}
                <div className="lg:col-span-12 bg-gradient-to-br from-indigo-50 via-white to-cyan-50/70 rounded-3xl p-7 md:p-8 text-slate-900 relative overflow-hidden shadow-sm border border-indigo-200/70">
                  <div className="absolute right-0 bottom-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl -mr-20 -mb-20 pointer-events-none"></div>

                  <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100/80 border border-indigo-200 text-indigo-700 font-mono text-[10px] font-bold uppercase tracking-wider mb-2.5">
                        <Zap className="w-3 h-3 text-indigo-600" />
                        ACCELERATED SPRINTING
                      </div>
                      <h2 className="text-2xl md:text-3xl font-black mb-1.5 tracking-tight text-slate-950 font-heading">
                        Ready to learn something new?
                      </h2>
                      <p className="text-slate-600 text-sm font-medium max-w-xl">
                        Generate an advanced, structured learning roadmap for any technical skill with week-by-week milestones and AI study guides.
                      </p>
                    </div>
                    <div className="flex gap-3 flex-wrap shrink-0">
                      <button
                        onClick={() => navigate('/roadmap')}
                        className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs px-5 py-3 rounded-xl cursor-pointer transition shadow-sm inline-flex items-center gap-2"
                      >
                        <Map className="w-4 h-4" />
                        <span>New Roadmap</span>
                      </button>
                      <button
                        onClick={() => navigate('/quiz')}
                        className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs px-5 py-3 rounded-xl transition cursor-pointer shadow-xs inline-flex items-center gap-2"
                      >
                        <Brain className="w-4 h-4 text-indigo-600" />
                        <span>Take Quiz</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Roadmaps tab */}
            {activeTab === 'roadmaps' && (
              <div>
                {safeRoadmaps.length === 0 ? (
                  <div className="flex flex-col gap-8">
                    {/* Onboarding Sprint Finder Wizard */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl mx-auto w-full text-center relative overflow-hidden border border-slate-200 shadow-sm">
                      {finderStep === 1 && (
                        <div className="animate-fade-in">
                          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center mx-auto mb-3 text-indigo-600">
                            <Zap className="w-6 h-6" />
                          </div>
                          <h2 className="text-2xl font-black text-slate-950 tracking-tight mb-2 font-heading">
                            Find Your Perfect Learning Path
                          </h2>
                          <p className="text-slate-600 font-medium text-xs md:text-sm mb-8">
                            Choose what you want to create and build:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                            {[
                              { id: 'web', title: 'Web & UI Frontends', desc: 'Build modern, responsive websites & web apps.', Icon: Palette },
                              { id: 'mobile', title: 'Mobile Applications', desc: 'Build Android/iOS native or cross-platform apps.', Icon: Smartphone },
                              { id: 'backend', title: 'Server APIs & Databases', desc: 'Write backend routes, models & databases.', Icon: Server },
                              { id: 'devops', title: 'DevOps & Deployments', desc: 'Configure cloud deployments & CI/CD servers.', Icon: Rocket },
                              { id: 'ai', title: 'AI, Machine Learning & Scripts', desc: 'Write models, data scripts & automations.', Icon: Bot },
                            ].map(({ id, title, desc, Icon }) => (
                              <div
                                key={id}
                                onClick={() => handleFinderSelectBuild(id)}
                                className="p-4 bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 rounded-2xl cursor-pointer hover:scale-[1.01] transition-all duration-200 flex items-start gap-3"
                              >
                                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-indigo-600 shrink-0">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                  <h4 className="font-extrabold text-slate-900 text-sm">{title}</h4>
                                  <p className="text-[11px] text-slate-500 mt-1 font-medium">{desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {finderStep === 2 && (
                        <div className="animate-fade-in">
                          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center mx-auto mb-3 text-indigo-600">
                            <Code2 className="w-6 h-6" />
                          </div>
                          <h2 className="text-2xl font-black text-slate-950 tracking-tight mb-2 font-heading">
                            Preferred Coding Language
                          </h2>
                          <p className="text-slate-600 font-medium text-xs md:text-sm mb-8">
                            Select the programming language you want to write code in:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                            {[
                              { id: 'js', name: 'JavaScript / React', desc: 'Great for Web & APIs', Icon: Code2 },
                              { id: 'py', name: 'Python', desc: 'Great for AI & Scripting', Icon: Terminal },
                              { id: 'java', name: 'Java', desc: 'Great for Android & Backends', Icon: Server },
                            ].map(({ id, name, desc, Icon }) => (
                              <div
                                key={id}
                                onClick={() => handleFinderSelectLang(id)}
                                className="p-5 bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 rounded-2xl cursor-pointer hover:scale-[1.02] transition-all duration-200 flex flex-col items-center text-center"
                              >
                                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-indigo-600 mb-3">
                                  <Icon className="w-5 h-5" />
                                </div>
                                <h4 className="font-extrabold text-slate-900 text-xs">{name}</h4>
                                <p className="text-[10px] text-slate-500 mt-1 font-semibold">{desc}</p>
                              </div>
                            ))}
                          </div>

                          <button
                            onClick={() => setFinderStep(1)}
                            className="text-xs font-bold text-slate-500 hover:text-slate-900 transition cursor-pointer"
                          >
                            ← Back to choices
                          </button>
                        </div>
                      )}

                      {finderStep === 3 && finderResult && (
                        <div className="animate-scale-up py-4">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-3 text-emerald-600">
                            <Award className="w-6 h-6" />
                          </div>
                          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block mb-1">
                            Recommended Sprint
                          </span>
                          <h2 className="text-3xl font-black text-slate-950 tracking-tight mb-2 font-heading">
                            {finderResult.skill} Roadmap
                          </h2>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                            Level: {finderResult.level} · 4-Week Track
                          </p>

                          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-8 max-w-md mx-auto text-left">
                            <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                              {finderResult.explanation}
                            </p>
                          </div>

                          <div className="flex gap-3 max-w-sm mx-auto flex-col sm:flex-row">
                            <button
                              disabled={generatingDemo}
                              onClick={() => handleStartCuratedTrack(finderResult.skill, finderResult.level, 4)}
                              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs py-3 rounded-xl cursor-pointer transition-colors inline-flex items-center justify-center gap-1.5"
                            >
                              <Rocket className="w-3.5 h-3.5" />
                              <span>{generatingDemo ? 'Generating Sprint...' : 'Launch This Sprint'}</span>
                            </button>
                            <button
                              onClick={handleFinderReset}
                              className="px-5 py-3 border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl cursor-pointer transition"
                            >
                              Restart Finder
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Curated Speed Templates */}
                    <div className="animate-slide-up">
                      <h3 className="font-extrabold text-xs text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1.5 justify-center">
                        <Zap className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Or Quick-Launch a Curated Speed Template</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {[
                          { skill: 'React', desc: 'Master state, hooks, responsive layouts & Vercel deployment', level: 'Intermediate', duration: 4, color: 'bg-cyan-50 text-cyan-700 border border-cyan-200' },
                          { skill: 'Python', desc: 'Understand basics, OOP, automation, lists & ML basics', level: 'Beginner', duration: 4, color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
                          { skill: 'DevOps', desc: 'Build Docker pipelines, CI/CD, Git, cloud basics & k8s', level: 'Advanced', duration: 4, color: 'bg-amber-50 text-amber-700 border border-amber-200' },
                        ].map((tmpl, idx) => (
                          <div
                            key={idx}
                            className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-indigo-300 transition-all duration-200 flex flex-col justify-between shadow-sm hover:shadow-md"
                          >
                            <div>
                              <div className={`w-10 h-10 rounded-xl ${tmpl.color} flex items-center justify-center font-black text-sm mb-3`}>
                                {tmpl.skill.charAt(0)}
                              </div>
                              <h4 className="font-extrabold text-slate-900 text-base font-heading">{tmpl.skill} Sprint</h4>
                              <p className="text-xs font-semibold text-indigo-600 mt-0.5">
                                {tmpl.level} · {tmpl.duration} Weeks
                              </p>
                              <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">{tmpl.desc}</p>
                            </div>
                            <button
                              onClick={() => handleStartCuratedTrack(tmpl.skill, tmpl.level, tmpl.duration)}
                              disabled={generatingDemo}
                              className="mt-4 w-full bg-slate-100 hover:bg-indigo-600 hover:text-white border border-slate-200 text-slate-800 font-semibold text-xs py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <span>{generatingDemo ? 'Spawning...' : 'Launch Track'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {safeRoadmaps.map((r) => (
                      <div
                        key={r._id}
                        onClick={() => navigate('/roadmap', { state: { autoLoadRoadmapId: r._id } })}
                        className="bg-white border border-slate-200 hover:border-indigo-300 rounded-3xl p-6 cursor-pointer hover:shadow-md transition-all duration-200"
                      >
                        <div className="flex items-center gap-4 mb-5">
                          <div
                            className={`w-12 h-12 rounded-xl ${
                              skillColors[r.skill] || 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            } flex items-center justify-center font-black text-lg`}
                          >
                            {r.skill.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-extrabold text-slate-950 tracking-tight text-lg">{r.skill}</h3>
                            <p className="text-xs font-semibold text-slate-500 mt-0.5">
                              {r.level} · {r.duration} weeks
                            </p>
                          </div>
                          <span
                            className={`ml-auto text-xs font-bold px-3 py-1 rounded-full border inline-flex items-center gap-1 ${
                              r.progress === 100
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            }`}
                          >
                            {r.progress === 100 && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {r.progress === 100 ? 'Done' : 'In Progress'}
                          </span>
                        </div>
                        <div className="mb-3">
                          <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                            <span className="text-slate-500 uppercase tracking-wider">Progress</span>
                            <span className="font-black text-indigo-600">{r.progress}%</span>
                          </div>
                          <div className="bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                            <div className="bg-indigo-600 h-2 rounded-full transition-all duration-500" style={{ width: `${r.progress}%` }} />
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 font-bold mt-4">
                          {r.weeks.filter((w) => w.completed).length} of {r.weeks.length} milestones complete
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quizzes tab */}
            {activeTab === 'quizzes' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-extrabold text-slate-950 tracking-tight font-heading">
                    Quiz Dashboard
                  </h2>
                  <button
                    onClick={() => navigate('/quiz')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-5 py-2.5 rounded-xl font-bold cursor-pointer transition shadow-xs inline-flex items-center gap-1.5"
                  >
                    <Brain className="w-4 h-4" />
                    <span>New Quiz</span>
                  </button>
                </div>
                {safeQuizzes.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 max-w-xl mx-auto p-8 animate-fade-in">
                    <div className="w-14 h-14 rounded-2xl bg-violet-50 border border-violet-200 flex items-center justify-center mx-auto mb-4 text-violet-600">
                      <Brain className="w-7 h-7" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-950 mb-2 font-heading">No quiz sessions yet</h2>
                    <p className="text-slate-500 mb-6 font-medium text-sm">
                      Test your technical milestone knowledge with instant feedback.
                    </p>
                    <button
                      onClick={() => navigate('/quiz')}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-xl font-bold text-sm cursor-pointer transition shadow-sm inline-flex items-center gap-1.5"
                    >
                      <span>Start First Quiz</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-in">
                    {safeQuizzes.map((q) => (
                      <div
                        key={q._id}
                        onClick={() => navigate('/quiz', { state: { resumeQuiz: q } })}
                        className="bg-white rounded-3xl p-5 border border-slate-200 hover:border-indigo-300 hover:shadow-md flex flex-col justify-between cursor-pointer transition-all duration-200"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 bg-violet-50 border border-violet-200 text-violet-600 rounded-2xl flex items-center justify-center shrink-0">
                              <Brain className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-extrabold text-slate-950 tracking-tight leading-tight truncate">{q.topic}</p>
                              <p className="text-xs text-slate-500 font-semibold mt-0.5">
                                {q.skill} · {q.questions.length} Qs
                              </p>
                            </div>
                          </div>
                          <div
                            className={`text-lg font-black ${
                              q.score >= 80
                                ? 'text-emerald-600'
                                : q.score >= 50
                                ? 'text-amber-600'
                                : q.completed
                                ? 'text-rose-600'
                                : 'text-indigo-600'
                            }`}
                          >
                            {q.completed ? `${q.score}%` : ''}
                          </div>
                        </div>
                        {q.completed ? (
                          <div className="bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200 mt-2">
                            <div
                              className={`h-2 rounded-full transition-all duration-500 ${
                                q.score >= 80 ? 'bg-emerald-500' : q.score >= 50 ? 'bg-amber-500' : 'bg-rose-400'
                              }`}
                              style={{ width: `${q.score}%` }}
                            />
                          </div>
                        ) : (
                          <div className="text-xs font-bold text-indigo-600 mt-1 inline-flex items-center gap-1">
                            <span>Continue quiz</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      <ChatBot />
    </div>
  )
}
