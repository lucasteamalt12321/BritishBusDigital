import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { Users, User, Video, MapPin, CheckCircle2 } from 'lucide-react'

export default function HomePage() {
  const { addBooking } = useApp()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [format, setFormat] = useState('Мини-группа (офлайн)')

  const formats = useMemo(
    () => [
      {
        title: 'Мини-группа (офлайн)',
        price: '5 500 ₽ / месяц',
        icon: Users,
        desc: 'До 8 человек, живое общение и поддержка в уютной атмосфере.',
      },
      {
        title: 'Индивидуально (офлайн)',
        price: '2 000 ₽ / занятие',
        icon: MapPin,
        desc: 'Персональный план и внимание только к вашим целям.',
      },
      {
        title: 'Индивидуально (онлайн Zoom)',
        price: '2 000 ₽ / занятие',
        icon: Video,
        desc: 'Удобно из дома: занятия в Zoom в комфортное время.',
      },
    ],
    []
  )

  const scrollToForm = () => {
    const el = document.getElementById('booking')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const cleanName = name.trim()
    const cleanPhone = phone.trim()
    if (!cleanName || !cleanPhone) return

    addBooking({ name: cleanName, phone: cleanPhone, format })
    alert('Спасибо! Мы свяжемся с вами')
    setName('')
    setPhone('')
    setFormat('Мини-группа (офлайн)')
  }

  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-10 md:pt-16 md:pb-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A]/5 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
              <CheckCircle2 size={16} className="text-[#D93838]" />
              Мини-группы до 8 человек • Занятия в Zoom
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#1E3A8A] md:text-5xl">
              Английский, на котором хочется говорить
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#1E3A8A]/80 md:text-lg">
              Тёплая студия для семейного и дружеского обучения: поддержим, объясним по-человечески и поможем
              говорить уверенно — в мини-группах до 8 человек или индивидуально онлайн и офлайн.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center rounded-xl bg-[#D93838] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
              >
                Записаться на пробное
              </button>
              <a
                href="#formats"
                className="inline-flex items-center justify-center rounded-xl border border-[#1E3A8A]/20 bg-white/60 px-5 py-3 text-sm font-semibold text-[#1E3A8A] hover:bg-white"
              >
                Посмотреть форматы
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-6 shadow-sm">
            <div className="font-heading text-xl font-bold text-[#1E3A8A]">Как проходят занятия</div>
            <ul className="mt-4 space-y-3 text-sm text-[#1E3A8A]/80">
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D93838]/10 text-[#D93838]">
                  <Users size={16} />
                </span>
                Мини-группы до 8 человек: больше практики и внимания каждому.
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D93838]/10 text-[#D93838]">
                  <Video size={16} />
                </span>
                Онлайн в Zoom или очно — выбирайте формат под себя.
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D93838]/10 text-[#D93838]">
                  <User size={16} />
                </span>
                Дружелюбная атмосфера, разбор ошибок без стресса.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="formats" className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <h2 className="font-heading text-2xl font-extrabold text-[#1E3A8A] md:text-3xl">Форматы обучения</h2>
        <p className="mt-2 text-sm text-[#1E3A8A]/70 md:text-base">Выберите то, что удобнее вам и вашему графику.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {formats.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-6 shadow-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D93838]/10 text-[#D93838]">
                  <Icon size={22} />
                </div>
                <div className="mt-4 font-heading text-lg font-bold text-[#1E3A8A]">{f.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-[#1E3A8A]/80">{f.desc}</div>
                <div className="mt-5 text-lg font-extrabold text-[#1E3A8A]">{f.price}</div>
              </div>
            )
          })}
        </div>
      </section>

      <section id="booking" className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-[#1E3A8A] md:text-3xl">Записаться на пробное</h2>
            <p className="mt-2 text-sm text-[#1E3A8A]/70 md:text-base">
              Оставьте контакты — мы свяжемся и подберём удобное время.
            </p>
          </div>

          <form onSubmit={onSubmit} className="rounded-3xl border border-[#1E3A8A]/10 bg-white/70 p-6 shadow-sm">
            <label className="block text-sm font-semibold text-[#1E3A8A]">Имя</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#1E3A8A]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#D93838]/60"
              placeholder="Например, Анна"
              required
            />

            <label className="mt-4 block text-sm font-semibold text-[#1E3A8A]">Телефон</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#1E3A8A]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#D93838]/60"
              placeholder="+7 (___) ___-__-__"
              required
            />

            <label className="mt-4 block text-sm font-semibold text-[#1E3A8A]">Формат</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#1E3A8A]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#D93838]/60"
            >
              <option>Мини-группа (офлайн)</option>
              <option>Индивидуально (офлайн)</option>
              <option>Индивидуально (онлайн Zoom)</option>
            </select>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[#D93838] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
            >
              Отправить заявку
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
