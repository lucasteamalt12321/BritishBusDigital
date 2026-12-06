import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)
const STORAGE_KEY = 'bbd_app_state_v1'

const defaultState = {
  bookings: [
    {
      id: 'b1',
      name: 'Мария Смирнова',
      phone: '+7 (916) 123-45-67',
      format: 'Мини-группа (офлайн)',
      createdAt: '2026-02-04',
    },
    {
      id: 'b2',
      name: 'Игорь Кузнецов',
      phone: '+7 (926) 555-10-20',
      format: 'Индивидуально (онлайн Zoom)',
      createdAt: '2026-02-03',
    },
  ],
  teacherStudents: [
    {
      id: 's1',
      name: 'Анна Петрова',
      group: 'Mini-group A (пн/ср 18:30)',
      groupPrice: '5 500 ₽ / месяц',
      paid: true,
    },
    {
      id: 's2',
      name: 'Дмитрий Волков',
      group: 'Mini-group A (пн/ср 18:30)',
      groupPrice: '5 500 ₽ / месяц',
      paid: false,
    },
    {
      id: 's3',
      name: 'Екатерина Лебедева',
      group: 'Индивидуально (офлайн, вт 17:00)',
      groupPrice: '2 000 ₽ / занятие',
      paid: true,
    },
    {
      id: 's4',
      name: 'Сергей Морозов',
      group: 'Индивидуально (Zoom, чт 19:00)',
      groupPrice: '2 000 ₽ / занятие',
      paid: false,
    },
  ],
  todaySchedule: [
    {
      id: 't1',
      time: '10:00',
      title: 'Mini-group B',
      note: 'Unit 7 — Speaking practice',
      attended: null,
    },
    {
      id: 't2',
      time: '15:30',
      title: 'Индивидуально: Екатерина Л.',
      note: 'Grammar: Present Perfect',
      attended: null,
    },
    {
      id: 't3',
      time: '18:30',
      title: 'Mini-group A',
      note: 'Unit 6 — Review + games',
      attended: null,
    },
    {
      id: 't4',
      time: '19:30',
      title: 'Индивидуально (Zoom): Сергей М.',
      note: 'Conversation club prep',
      attended: null,
    },
  ],
  student: {
    name: 'Анна',
    nextLesson: {
      date: 'Понедельник, 10 февраля',
      time: '18:30',
      format: 'Mini-group A (офлайн)',
      zoomUrl: 'https://zoom.us/j/123456789',
    },
    homework: [
      { id: 'h1', text: 'Unit 6 — Vocabulary (слова, с. 41)', done: true },
      { id: 'h2', text: 'Reading — стр. 42', done: false },
      { id: 'h3', text: 'Workbook — упр. 3–4, с. 28', done: false },
    ],
    progressPercent: 68,
    weekSchedule: [
      { day: 'Пн, 10 фев', time: '18:30', title: 'Mini-group A' },
      { day: 'Ср, 12 фев', time: '18:30', title: 'Mini-group A' },
      { day: 'Пт, 14 фев', time: '17:00', title: 'Speaking club (по желанию)' },
    ],
  },
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch {
    return defaultState
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore
    }
  }, [state])

  const addBooking = (booking) => {
    setState((prev) => ({
      ...prev,
      bookings: [
        {
          id: `b-${Date.now()}`,
          createdAt: new Date().toISOString().slice(0, 10),
          ...booking,
        },
        ...prev.bookings,
      ],
    }))
  }

  const toggleStudentPaid = (id) => {
    setState((prev) => ({
      ...prev,
      teacherStudents: prev.teacherStudents.map((s) =>
        s.id === id ? { ...s, paid: !s.paid } : s
      ),
    }))
  }

  const setTodayAttendance = (id, attended) => {
    setState((prev) => ({
      ...prev,
      todaySchedule: prev.todaySchedule.map((item) =>
        item.id === id ? { ...item, attended } : item
      ),
    }))
  }

  const toggleHomework = (id) => {
    setState((prev) => ({
      ...prev,
      student: {
        ...prev.student,
        homework: prev.student.homework.map((h) =>
          h.id === id ? { ...h, done: !h.done } : h
        ),
      },
    }))
  }

  const value = useMemo(
    () => ({
      ...state,
      addBooking,
      toggleStudentPaid,
      setTodayAttendance,
      toggleHomework,
    }),
    [state]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
