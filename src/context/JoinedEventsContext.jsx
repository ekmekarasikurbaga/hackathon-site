import { createContext, useContext, useEffect, useState } from 'react'
import { EVENTS } from '../data/events.js'

const STORAGE_KEY = 'kampus-etkinlik:joined'
const CRISIS_STATE_KEY = 'kampus-etkinlik:crisis-v1'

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

  // Kriz 1 & Kriz 2 durumu: demo süresini ve etkinlik bazlı bekleme listesi/yumuşak çıkış/overbooking verilerini tutar
  const [crisisData, setCrisisData] = useState(() => {
    try {
      const raw = window.localStorage.getItem(CRISIS_STATE_KEY)
      return raw ? JSON.parse(raw) : { demoSeconds: 60, events: {} }
    } catch {
      return { demoSeconds: 60, events: {} }
    }
  })

  const [, setTick] = useState(0)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(joinedIds))
    } catch {
      // yoksay
    }
  }, [joinedIds])

  useEffect(() => {
    try {
      window.localStorage.setItem(CRISIS_STATE_KEY, JSON.stringify(crisisData))
    } catch {
      // yoksay
    }
  }, [crisisData])

  // Süreli bekleme hakkı ve yumuşak çıkış geri sayımını her saniye kontrol eder
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now()
      let changed = false
      const nextEvents = { ...crisisData.events }

      Object.keys(nextEvents).forEach((eventId) => {
        const st = { ...nextEvents[eventId] }
        let localChanged = false

        // 1. Yumuşak çıkış süresi dolduysa koltuğu kalıcı olarak boşalt ve sıradakine hak ver
        if (st.softLeave && st.softLeave.expiresAt <= now) {
          st.softLeave = null
          if (st.activeCount > 0) st.activeCount -= 1
          localChanged = true
          if (st.waitlist && st.waitlist.length > 0 && !st.activeOffer) {
            const [nextPerson, ...rest] = st.waitlist
            st.waitlist = rest
            st.activeOffer = {
              ...nextPerson,
              expiresAt: now + (crisisData.demoSeconds || 60) * 1000,
            }
          }
        }

        // 2. Sıradaki kişiye verilen süreli katılım hakkı dolduysa hakkı bir sonrakine geçir
        if (st.activeOffer && st.activeOffer.expiresAt <= now) {
          st.activeOffer = null
          localChanged = true
          if (st.waitlist && st.waitlist.length > 0) {
            const [nextPerson, ...rest] = st.waitlist
            st.waitlist = rest
            st.activeOffer = {
              ...nextPerson,
              expiresAt: now + (crisisData.demoSeconds || 60) * 1000,
            }
          }
        }

        if (localChanged) {
          nextEvents[eventId] = st
          changed = true
        }
      })

      if (changed) {
        setCrisisData((prev) => ({ ...prev, events: nextEvents }))
      } else {
        setTick((t) => t + 1)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [crisisData])

  const getEventCrisis = (eventId) => {
    const base = EVENTS.find((e) => String(e.id) === String(eventId))
    const saved = crisisData.events[eventId]
    if (saved) return saved
    return {
      capacity: base ? base.capacity : 30,
      activeCount: base ? base.attendees : 0,
      waitlist: [], // { id, name, isCurrentUser, joinedAt }
      activeOffer: null, // { id, name, isCurrentUser, expiresAt }
      softLeave: null, // { expiresAt }
      overbookingNotice: null,
    }
  }

  const updateEventCrisis = (eventId, updater) => {
    setCrisisData((prev) => {
      const current = prev.events[eventId] || getEventCrisis(eventId)
      const updated = updater(current)
      return {
        ...prev,
        events: {
          ...prev.events,
          [eventId]: updated,
        },
      }
    })
  }

  const setDemoSeconds = (seconds) => {
    setCrisisData((prev) => ({ ...prev, demoSeconds: seconds }))
  }

  const isJoined = (id) => joinedIds.includes(id)

  // Normal katılım veya süreli hakkı onaylama
  const joinActive = (eventId) => {
    if (!joinedIds.includes(eventId)) {
      setJoinedIds((ids) => [...ids, eventId])
    }
    updateEventCrisis(eventId, (st) => {
      const wasOffer = st.activeOffer?.isCurrentUser
      return {
        ...st,
        activeCount: Math.min(st.capacity, st.activeCount + 1),
        activeOffer: wasOffer ? null : st.activeOffer,
        softLeave: null,
        waitlist: st.waitlist.filter((w) => !w.isCurrentUser),
      }
    })
  }

  // Kriz 1: Bekleme listesine katıl
  const joinWaitlist = (eventId, userName = 'Sen (Mevcut Öğrenci)') => {
    updateEventCrisis(eventId, (st) => {
      if (st.waitlist.some((w) => w.isCurrentUser) || st.activeOffer?.isCurrentUser) return st
      const newEntry = {
        id: `user-${Date.now()}`,
        name: userName,
        isCurrentUser: true,
        joinedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      }
      return {
        ...st,
        waitlist: [...st.waitlist, newEntry],
      }
    })
  }

  const leaveWaitlist = (eventId) => {
    updateEventCrisis(eventId, (st) => ({
      ...st,
      waitlist: st.waitlist.filter((w) => !w.isCurrentUser),
      activeOffer: st.activeOffer?.isCurrentUser ? null : st.activeOffer,
    }))
  }

  // Kriz 1: Yumuşak Çıkış (Hemen Sil veya Süre Tanı/Beklet)
  const leaveEventWithMode = (eventId, mode) => {
    const now = Date.now()
    const durationMs = (crisisData.demoSeconds || 60) * 1000

    if (mode === 'immediate') {
      setJoinedIds((ids) => ids.filter((x) => x !== eventId))
      updateEventCrisis(eventId, (st) => {
        const nextActive = Math.max(0, st.activeCount - 1)
        let nextWaitlist = [...st.waitlist]
        let nextOffer = st.activeOffer
        if (!nextOffer && nextWaitlist.length > 0 && nextActive < st.capacity) {
          const [first, ...rest] = nextWaitlist
          nextWaitlist = rest
          nextOffer = { ...first, expiresAt: now + durationMs }
        }
        return {
          ...st,
          activeCount: nextActive,
          waitlist: nextWaitlist,
          activeOffer: nextOffer,
          softLeave: null,
        }
      })
    } else if (mode === 'hold') {
      // Kullanıcı ayrılır ama koltuk y süresi boyunca onun için bekletilir
      setJoinedIds((ids) => ids.filter((x) => x !== eventId))
      updateEventCrisis(eventId, (st) => ({
        ...st,
        softLeave: { expiresAt: now + durationMs },
      }))
    }
  }

  // Yumuşak çıkış süresi dolmadan geri dönme
  const reclaimSoftLeave = (eventId) => {
    if (!joinedIds.includes(eventId)) {
      setJoinedIds((ids) => [...ids, eventId])
    }
    updateEventCrisis(eventId, (st) => ({
      ...st,
      softLeave: null,
    }))
  }

  // Kriz 2: Salon değişikliği -> Kontenjan 50'den 30'a düşer, 42 kayıttan son 12 kişi bekleme listesine alınır
  const triggerOverbookingCrisis = (eventId) => {
    const now = Date.now()
    const durationMs = (crisisData.demoSeconds || 60) * 1000
    const userWasJoined = joinedIds.includes(eventId)

    // Eğer kullanıcı bu etkinliğe kayıtlıysa, şeffaf LIFO kuralı gereği son kayıt olduğu varsayılarak bekleme listesine aktarılır
    if (userWasJoined) {
      setJoinedIds((ids) => ids.filter((x) => x !== eventId))
    }

    const displacedUsers = Array.from({ length: 12 }, (_, idx) => {
      const isMe = idx === 0 && userWasJoined
      return {
        id: `overbook-${idx + 1}`,
        name: isMe ? 'Sen (Son Kayıt #42 — Bekleme Listesine Aktarıldın)' : `Katılımcı #${42 - idx} (Son Kayıt)`,
        isCurrentUser: isMe,
        joinedAt: `14:${String(59 - idx).padStart(2, '0')}`,
      }
    })

    updateEventCrisis(eventId, (st) => {
      const mergedWaitlist = [...displacedUsers, ...st.waitlist]
      return {
        ...st,
        capacity: 30,
        activeCount: 30,
        waitlist: mergedWaitlist,
        activeOffer: st.activeOffer || null,
        softLeave: null,
        overbookingNotice:
          'Salon değişikliği nedeniyle kontenjan 50’den 30’a düşürüldü. Mevcut 42 kayıttan en son kayıt olan 12 katılımcı şeffaf LIFO kuralı gereği bekleme listesine aktarıldı.',
        demoLastTriggered: now + durationMs,
      }
    })
  }

  const resetEventCrisis = (eventId) => {
    setCrisisData((prev) => {
      const next = { ...prev.events }
      delete next[eventId]
      return { ...prev, events: next }
    })
  }

  const toggleJoined = (id) => {
    if (joinedIds.includes(id)) {
      leaveEventWithMode(id, 'immediate')
    } else {
      joinActive(id)
    }
  }

  return (
    <JoinedEventsContext.Provider
      value={{
        joinedIds,
        isJoined,
        toggleJoined,
        demoSeconds: crisisData.demoSeconds || 60,
        setDemoSeconds,
        getEventCrisis,
        joinActive,
        joinWaitlist,
        leaveWaitlist,
        leaveEventWithMode,
        reclaimSoftLeave,
        triggerOverbookingCrisis,
        resetEventCrisis,
      }}
    >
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