import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { CalendarCheck, ClipboardList, Wallet, Phone, Check, X } from 'lucide-react'

function StatCard({ title, value, hint }) {
  return (
    <div className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-5 shadow-sm">
      <div className="text-sm text-[#1E3A8A]/70">{title}</div>
      <div className="mt-2 font-heading text-2xl font-extrabold text-[#1E3A8A]">{value}</div>
      {hint && <div className="mt-1 text-xs text-[#1E3A8A]/60">{hint}</div>}
    </div>
  )
}

export default function TeacherPage() {
  const {
    bookings,
    teacherStudents,
    todaySchedule,
    toggleStudentPaid,
    setTodayAttendance,
  } = useApp()

  const todayLessonsCount = todaySchedule.length
  const newRequestsCount = bookings.length
  const debtsCount = useMemo(
    () => teacherStudents.filter((s) => !s.paid).length,
    [teacherStudents]
  )

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-sm text-[#1E3A8A]/70">Панель преподавателя</div>
          <h1 className="mt-1 font-heading text-2xl font-extrabold text-[#1E3A8A] md:text-3xl">
            Сегодня и ученики
          </h1>
        </div>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard title="Занятий сегодня" value={todayLessonsCount} hint="По расписанию на день" />
        <StatCard title="Новых заявок" value={newRequestsCount} hint="Из формы на сайте" />
        <StatCard title="Долгов по оплате" value={debtsCount} hint="Ученики со статусом «Долг»" />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 font-heading text-lg font-bold text-[#1E3A8A]">
            <CalendarCheck size={20} className="text-[#D93838]" />
            Расписание на сегодня
          </div>

          <div className="mt-4 space-y-3">
            {todaySchedule.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-[#1E3A8A]">
                      {item.time} • {item.title}
                    </div>
                    <div className="mt-1 text-sm text-[#1E3A8A]/70">{item.note}</div>
                  </div>
                  <div
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      item.attended === true
                        ? 'bg-green-100 text-green-800'
                        : item.attended === false
                          ? 'bg-[#D93838]/10 text-[#D93838]'
                          : 'bg-[#1E3A8A]/10 text-[#1E3A8A]'
                    }`}
                  >
                    {item.attended === true ? 'Отмечено' : item.attended === false ? 'Не пришёл' : 'Не отмечено'}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTodayAttendance(item.id, true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-3 text-sm font-semibold text-white hover:opacity-95 active:opacity-90"
                  >
                    <Check size={18} />
                    Был(а)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTodayAttendance(item.id, false)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D93838]/30 bg-white px-4 py-3 text-sm font-semibold text-[#D93838] hover:bg-[#D93838]/5 active:bg-[#D93838]/10"
                  >
                    <X size={18} />
                    Не пришёл
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 font-heading text-lg font-bold text-[#1E3A8A]">
            <Wallet size={20} className="text-[#D93838]" />
            Ученики и оплаты
          </div>

          <div className="mt-4 space-y-3">
            {teacherStudents.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleStudentPaid(s.id)}
                className="w-full text-left rounded-2xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-4 hover:bg-[#F3EFE6] transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-[#1E3A8A]">{s.name}</div>
                    <div className="mt-1 text-sm text-[#1E3A8A]/70">{s.group}</div>
                    <div className="mt-1 text-xs text-[#1E3A8A]/60">Стоимость: {s.groupPrice}</div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      s.paid ? 'bg-green-100 text-green-800' : 'bg-[#D93838]/10 text-[#D93838]'
                    }`}
                  >
                    {s.paid ? 'Оплачено' : 'Долг'}
                  </span>
                </div>
                <div className="mt-3 text-xs text-[#1E3A8A]/60">Нажмите, чтобы переключить статус оплаты</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 font-heading text-lg font-bold text-[#1E3A8A]">
          <ClipboardList size={20} className="text-[#D93838]" />
          Заявки
        </div>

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
