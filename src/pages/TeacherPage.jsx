import { useApp } from '../context/AppContext'
import { ClipboardList, Phone } from 'lucide-react'

export default function TeacherPage() {
  const { bookings } = useApp()

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-sm text-[#1E3A8A]/70">Панель преподавателя</div>
          <h1 className="mt-1 font-heading text-2xl font-extrabold text-[#1E3A8A] md:text-3xl">
            Юлия Морозова
          </h1>
          <p className="mt-2 text-sm text-[#1E3A8A]/70">
            Только заявки с сайта. Ничего лишнего заполнять не нужно.
          </p>
        </div>
      </div>

      <section className="mt-6 rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 font-heading text-lg font-bold text-[#1E3A8A]">
          <ClipboardList size={20} className="text-[#D93838]" />
          Заявки
        </div>
        <p className="mt-1 text-sm text-[#1E3A8A]/70">Новые заявки — свяжитесь одним нажатием.</p>

        {bookings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-4 text-sm text-[#1E3A8A]/70">
            Пока нет новых заявок.
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-4"
              >
                <div className="text-sm font-semibold text-[#1E3A8A]">{b.name}</div>
                <div className="mt-1 text-sm text-[#1E3A8A]/70">{b.phone}</div>
                <div className="mt-1 text-xs text-[#1E3A8A]/60">Формат: {b.format}</div>
                <a
                  href={`tel:${b.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D93838] px-4 py-3 text-sm font-semibold text-white hover:opacity-95 active:opacity-90"
                >
                  <Phone size={18} />
                  Связаться
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
