import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

interface IdleLockCtx {
  locked: boolean
  unlock: () => void
  enabled: boolean
  toggleEnabled: () => void
  timeoutMinutes: number
  setTimeoutMinutes: (n: number) => void
}

const Ctx = createContext<IdleLockCtx | null>(null)

const MS_PER_MINUTE = 60_000
/** Eventos que contam como "usuário presente". */
const ACTIVITY_EVENTS = ['mousemove', 'keydown', 'click', 'scroll'] as const
/** `mousemove` dispara a cada pixel: sem esta janela, cada movimento do mouse causaria um par
 * clearTimeout/setTimeout. Reagendar no máximo uma vez por segundo é indistinguível na prática. */
const ACTIVITY_THROTTLE_MS = 1_000

export function IdleLockProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useLocalStorage('opsphere-idle-lock-enabled', false)
  const [timeoutMinutes, setTimeoutMinutes] = useLocalStorage('opsphere-idle-lock-minutes', 10)
  const [locked, setLocked] = useState(false)
  const timer = useRef<number | null>(null)
  const lastActivity = useRef(0)

  const clearTimer = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
  }, [])

  const resetTimer = useCallback(() => {
    clearTimer()
    if (!enabled || locked) return
    timer.current = window.setTimeout(() => setLocked(true), timeoutMinutes * MS_PER_MINUTE)
  }, [clearTimer, enabled, locked, timeoutMinutes])

  useEffect(() => {
    if (!enabled) { clearTimer(); return }

    const onActivity = () => {
      const now = Date.now()
      if (now - lastActivity.current < ACTIVITY_THROTTLE_MS) return
      lastActivity.current = now
      resetTimer()
    }

    ACTIVITY_EVENTS.forEach(e => window.addEventListener(e, onActivity, { passive: true }))
    resetTimer()
    return () => {
      ACTIVITY_EVENTS.forEach(e => window.removeEventListener(e, onActivity))
      clearTimer()
    }
  }, [enabled, resetTimer, clearTimer])

  const unlock = useCallback(() => {
    // Zerar o marcador evita que o throttle engula o primeiro movimento pós-desbloqueio,
    // o que deixaria a sessão sem timer até a próxima atividade.
    lastActivity.current = 0
    setLocked(false)
  }, [])

  const toggleEnabled = useCallback(() => setEnabled(v => !v), [setEnabled])

  const value = useMemo<IdleLockCtx>(
    () => ({ locked, unlock, enabled, toggleEnabled, timeoutMinutes, setTimeoutMinutes }),
    [locked, unlock, enabled, toggleEnabled, timeoutMinutes, setTimeoutMinutes],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useIdleLock() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useIdleLock deve ser usado dentro de IdleLockProvider')
  return ctx
}
