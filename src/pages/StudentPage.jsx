import { useApp } from '../context/AppContext'
import { CalendarDays, Video, CheckSquare } from 'lucide-react'

export default function StudentPage() {
  const { student, toggleHomework } = useApp()

  const doneCount = student.homework.filter((h) => h.done).length
  const totalCount = student.homework.length

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <div className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-5 md:p-8 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm text-[#1E3A8A]/70">Кабинет ученика</div>
            <h1 className="mt-1 font-heading text-2xl font-extrabold text-[#1E3A8A] md:text-3xl">
              Привет, {student.name}!
            </h1>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <section className="rounded-3xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-5">
            <div className="flex items-center gap-2 font-heading text-lg font-bold text-[#1E3A8A]">
              <CalendarDays size={20} className="text-[#D93838]" />
              Ближайшее занятие
            </div>
            <div className="mt-3 text-sm text-[#1E3A8A]/80">
              <div className="font-semibold text-[#1E3A8A]">{student.nextLesson.date}</div>
              <div className="mt-1">{student.nextLesson.time} • {student.nextLesson.format}</div>
            </div>
            <a
              href={student.nextLesson.zoomUrl}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D93838] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
            >
              <Video size={18} />
              Подключиться в Zoom
            </a>
          </section>

          <section className="rounded-3xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-5">
            <div className="flex items-center gap-2 font-heading text-lg font-bold text-[#1E3A8A]">
              <CheckSquare size={20} className="text-[#D93838]" />
              Домашнее задание
            </div>
            <div className="mt-2 text-xs text-[#1E3A8A]/70">Выполнено: {doneCount}/{totalCount}</div>

            <div className="mt-4 space-y-3">
              {student.homework.map((item) => (
                <label
                  key={item.id}
                  className="flex items-start gap-3 rounded-2xl border border-[#1E3A8A]/10 bg-white/70 p-4"
                >
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 accent-[#D93838]"
                    checked={item.done}
                    onChange={() => toggleHomework(item.id)}
                  />
                  <span className={`text-sm leading-relaxed ${item.done ? 'text-[#1E3A8A]/50 line-through' : 'text-[#1E3A8A]'}`}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-4 rounded-3xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-5">
          <div className="font-heading text-lg font-bold text-[#1E3A8A]">Прогресс</div>
          <div className="mt-2 text-sm text-[#1E3A8A]/70">Сейчас: {student.progressPercent}%</div>
          <div className="mt-3 h-3 w-full rounded-full bg-[#1E3A8A]/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#D93838]"
              style={{ width: `${student.progressPercent}%` }}
            />
          </div>
        </section>

        <section className="mt-4 rounded-3xl border border-[#1E3A8A]/10 bg-[#F9F6F0] p-5">
          <div className="font-heading text-lg font-bold text-[#1E3A8A]">Расписание на неделю</div>
          <div className="mt-4 space-y-3">
            {student.weekSchedule.map((item, idx) => (
              <div
                key={`${item.day}-${idx}`}
                className="rounded-2xl border border-[#1E3A8A]/10 bg-white/70 p-4"
              >
                <div className="text-sm font-semibold text-[#1E3A8A]">{item.day}</div>
                <div className="mt-1 text-sm text-[#1E3A8A]/80">{item.time} • {item.title}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
