import { NavLink } from 'react-router-dom'
import { FaMoon, FaSun, FaSchool } from 'react-icons/fa'

export default function Navbar({ isDark, onToggle }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-8">
        <NavLink to="/" className="inline-flex items-center gap-3 text-lg font-semibold text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/20">
            <FaSchool />
          </span>
          EduCase Schools
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium transition ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/add-school"
            className={({ isActive }) =>
              `text-sm font-medium transition ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`
            }
          >
            Add School
          </NavLink>
        </nav>

        <button
          onClick={onToggle}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
          type="button"
          aria-label="Toggle dark mode"
        >
          {isDark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </header>
  )
}
