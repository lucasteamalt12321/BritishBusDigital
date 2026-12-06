import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Bus } from 'lucide-react'

const navLinkClass = ({ isActive }) =>
  `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
    isActive
      ? 'bg-[#D93838]/10 text-[#D93838]'
      : 'text-[#1E3A8A] hover:bg-[#1E3A8A]/5'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#F9F6F0]/95 backdrop-blur border-b border-[#1E3A8A]/10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D93838] text-white">
              <Bus size={20} />
            </span>
            <div className="leading-tight">
              <div className="font-heading text-lg font-extrabold text-[#1E3A8A]">British Bus</div>
              <div className="text-xs text-[#1E3A8A]/70">Digital</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={navLinkClass} end>
              Сайт
            </NavLink>
            <NavLink to="/student" className={navLinkClass}>
              Демо: Кабинет ученика
            </NavLink>
            <NavLink to="/teacher" className={navLinkClass}>
              Демо: Панель преподавателя
            </NavLink>
          </nav>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#1E3A8A] hover:bg-[#1E3A8A]/5"
            aria-label="Открыть меню"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-1 rounded-2xl border border-[#1E3A8A]/10 bg-white/70 p-2">
              <NavLink to="/" className={navLinkClass} end onClick={() => setOpen(false)}>
                Сайт
              </NavLink>
              <NavLink to="/student" className={navLinkClass} onClick={() => setOpen(false)}>
                Демо: Кабинет ученика
              </NavLink>
              <NavLink to="/teacher" className={navLinkClass} onClick={() => setOpen(false)}>
                Демо: Панель преподавателя
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
