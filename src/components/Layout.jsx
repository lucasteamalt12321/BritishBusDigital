import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1E3A8A]">
      <Navbar />
      <Outlet />
      <footer className="mt-12 border-t border-[#1E3A8A]/10">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-[#1E3A8A]/70">
          <div className="font-heading font-semibold text-[#1E3A8A]">British Bus Digital</div>
          <div className="mt-1">Уютная студия английского: мини-группы и индивидуальные занятия онлайн и офлайн.</div>
        </div>
      </footer>
    </div>
  )
}
