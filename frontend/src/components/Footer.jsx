import { Link } from 'react-router-dom'
import Logo, { BrandWordmark } from './Logo'

function Footer() {
  return (
    <footer className="py-10 px-6 sm:px-10 lg:px-14 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="poly-card oldskool-shadow px-6 sm:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Logo size="w-9 h-9" />
            <div>
              <BrandWordmark className="text-2xl" />
              <p className="text-xs text-purple-200/75 mt-0.5">
                Clean, focused skill sprints &amp; quick quizzes
              </p>
            </div>
          </div>

          {/* Clean Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-sm font-semibold text-purple-100/85">
            <Link to="/skills" className="hover:text-pink-300 transition-colors">
              Skills
            </Link>
            <Link to="/builder" className="hover:text-pink-300 transition-colors">
              Builder
            </Link>
            <Link to="/features" className="hover:text-pink-300 transition-colors">
              Features
            </Link>
            <Link to="/faq" className="hover:text-pink-300 transition-colors">
              FAQ
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('skillsprint:open-compliance'))}
              className="hover:text-pink-300 transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <a
              href="https://github.com/AsadLearns/Skillsprint"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-300 transition-colors"
            >
              GitHub
            </a>
          </div>

          {/* Copyright */}
          <div className="text-xs text-purple-200/70 text-center md:text-right">
            Made by <span className="text-white font-bold">Asad</span> · © 2026 SkillSprint
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
