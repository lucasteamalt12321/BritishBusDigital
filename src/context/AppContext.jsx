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
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : defaultState.bookings,
    }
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

  const value = useMemo(
    () => ({
      bookings: state.bookings,
      addBooking,
    }),
    [state.bookings]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
