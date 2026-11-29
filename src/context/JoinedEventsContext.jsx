import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'kampus-etkinlik:joined'

const JoinedEventsContext = createContext(null)

export function JoinedEventsProvider({ children }) {
  const [joinedIds, setJoinedIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(joinedIds))
    } catch {
      // storage unavailable (private mode etc.) — state stays in memory
    }
  }, [joinedIds])

  const isJoined = (id) => joinedIds.includes(id)
  const toggleJoined = (id) =>
    setJoinedIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    )

  return (
    <JoinedEventsContext.Provider value={{ joinedIds, isJoined, toggleJoined }}>
      {children}
    </JoinedEventsContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useJoinedEvents() {
  const ctx = useContext(JoinedEventsContext)
  if (!ctx) {
    throw new Error('useJoinedEvents, JoinedEventsProvider içinde kullanılmalı')
  }
  return ctx
}
