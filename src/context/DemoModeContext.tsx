import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { navigation } from '../config/navigation'
import type { ModuleId } from '../types'

interface DemoModeCtx {
  active: boolean
  start: () => void
  stop: () => void
}

const Ctx = createContext<DemoModeCtx | null>(null)

/** Intervalo entre módulos no modo de demonstração automática. */
const DEMO_STEP_INTERVAL_MS = 4_000

export function DemoModeProvider({ children, currentModule, onNavigate }: { children: ReactNode; currentModule: ModuleId; onNavigate: (id: ModuleId) => void }) {
  const [active, setActive] = useState(false)
  const timer = useRef<number | null>(null)
  const moduleRef = useRef(currentModule)
  moduleRef.current = currentModule
  const navigateRef = useRef(onNavigate)
  navigateRef.current = onNavigate

  const start = useCallback(() => {
    if (timer.current !== null) return
    setActive(true)
    timer.current = window.setInterval(() => {
      const i = navigation.findIndex(n => n.id === moduleRef.current)
      navigateRef.current(navigation[(i + 1) % navigation.length].id)
    }, DEMO_STEP_INTERVAL_MS)
  }, [])

  const stop = useCallback(() => {
    setActive(false)
    if (timer.current !== null) {
      window.clearInterval(timer.current)
      timer.current = null
    }
  }, [])

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current) }, [])

  const value = useMemo<DemoModeCtx>(() => ({ active, start, stop }), [active, start, stop])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useDemoMode() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useDemoMode deve ser usado dentro de DemoModeProvider')
  return ctx
}
