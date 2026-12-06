import { Link } from 'react-router-dom'
import Logo, { BrandWordmark } from './Logo'

function Footer() {
  return (
    <footer className="bg-[#0b0716]/85 backdrop-blur-md text-purple-200/80 py-14 px-6 sm:px-10 lg:px-14 border-t border-purple-500/25 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-purple-500/20">
          <div className="flex items-center gap-3">
            <Logo size="w-9 h-9" />
            <div>
              <div className="flex items-center gap-2">
                <BrandWordmark className="text-xl" />
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-purple-900/60 text-purple-200 border border-purple-500/30">
                  ENGINE
                </span>
              </div>
              <p className="text-xs text-purple-300/70 font-medium mt-0.5">
                Clean, focused skill sprints &amp; quick quizzes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 font-mono text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>All Systems Operational</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 text-xs font-mono">
          <div className="flex flex-wrap justify-center gap-6 uppercase tracking-wider text-purple-200/80 font-semibold">
            <Link to="/skills" className="hover:text-white transition">Skills</Link>
            <Link to="/builder" className="hover:text-white transition">AI Builder</Link>
            <Link to="/features" className="hover:text-white transition">Features</Link>
            <Link to="/faq" className="hover:text-white transition">FAQ</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('skillsprint:open-compliance'))}
              className="hover:text-white transition cursor-pointer"
            >
              Privacy &amp; DPDP
            </button>
            <a
              href="https://github.com/AsadLearns/Skillsprint"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition flex items-center gap-1.5"
            >
              <span>GitHub</span>
            </a>
          </div>

          <div className="text-purple-300/70 text-center sm:text-right font-medium">
            Engineered by <span className="text-white font-bold">Asad</span> · © 2026 SkillSprint
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
