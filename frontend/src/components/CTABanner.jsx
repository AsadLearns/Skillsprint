import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

function CTABanner() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <section className="bg-transparent pb-24 px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="surface-card max-w-4xl mx-auto rounded-3xl px-8 py-16 text-center relative overflow-hidden"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[450px] h-48 bg-gradient-to-r from-indigo-500/12 via-cyan-500/12 to-violet-500/12 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 mb-6 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span className="font-mono text-[10px] text-indigo-700 font-bold uppercase tracking-[0.2em]">
              Ready when you are
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight mb-4 font-display">
            Your first sprint <span className="gradient-text">starts today.</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg max-w-lg mx-auto mb-8 font-normal leading-relaxed">
            Free to use. No credit card required. Pick a skill and start your 4-week plan in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(user ? "/dashboard" : "/signup")}
              className="w-full sm:w-auto bg-slate-950 hover:bg-indigo-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 text-sm md:text-base group"
            >
              <span>{user ? "Go to Dashboard" : "Start learning free"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <button
              onClick={() => navigate("/skills")}
              className="w-full sm:w-auto bg-white/90 hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold px-6 py-3.5 rounded-xl transition cursor-pointer text-sm md:text-base shadow-2xs"
            >
              Browse Skills
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
              Free Forever
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />
              Zero Credit Card
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Instant 4-Week Roadmaps
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default CTABanner
