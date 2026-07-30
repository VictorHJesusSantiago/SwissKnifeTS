import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { ModuleId } from '../types'

interface NavigationStatsCtx {
  recentModules: ModuleId[]
  visitCounts: Partial<Record<ModuleId, number>>
  recordVisit: (id: ModuleId) => void
  usageSecondsToday: number
}

const Ctx = createContext<NavigationStatsCtx | null>(null)

const USAGE_TICK_MS = 1_000
/** Persistir o contador a cada segundo custava, por segundo: uma serialização JSON, uma escrita
 * no localStorage, um postMessage entre abas e um re-render de toda a árvore de consumidores.
 * Acumulamos em ref e gravamos em lote. */
const USAGE_FLUSH_INTERVAL_MS = 30_000
/** Dias de histórico mantidos — sem poda o mapa cresce indefinidamente (uma chave por dia). */
const USAGE_RETENTION_DAYS = 90

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function pruneOldDays(days: Record<string, number>): Record<string, number> {
  const cutoff = new Date(Date.now() - USAGE_RETENTION_DAYS * 86_400_000).toISOString().slice(0, 10)
  return Object.fromEntries(Object.entries(days).filter(([day]) => day >= cutoff))
}

export function NavigationStatsProvider({ children }: { children: ReactNode }) {
  const [recentModules, setRecentModules] = useLocalStorage<ModuleId[]>('opsphere-recent-modules', [])
  const [visitCounts, setVisitCounts] = useLocalStorage<Partial<Record<ModuleId, number>>>('opsphere-visit-counts', {})
  const [usageByDay, setUsageByDay] = useLocalStorage<Record<string, number>>('opsphere-usage-seconds', {})

  // Segundos ainda não persistidos; em ref para que o tick de 1s não re-renderize nada.
  const pendingSeconds = useRef(0)

  const recordVisit = useCallback((id: ModuleId) => {
    setRecentModules(list => [id, ...list.filter(m => m !== id)].slice(0, 8))
    setVisitCounts(counts => ({ ...counts, [id]: (counts[id] ?? 0) + 1 }))
  }, [setRecentModules, setVisitCounts])

  const flush = useCallback(() => {
    const seconds = pendingSeconds.current
    if (seconds === 0) return
    pendingSeconds.current = 0
    const key = todayKey()
    setUsageByDay(days => pruneOldDays({ ...days, [key]: (days[key] ?? 0) + seconds }))
  }, [setUsageByDay])

  useEffect(() => {
    const tick = window.setInterval(() => {
      if (document.visibilityState === 'visible') pendingSeconds.current += USAGE_TICK_MS / 1000
    }, USAGE_TICK_MS)
    const flushTimer = window.setInterval(flush, USAGE_FLUSH_INTERVAL_MS)
    // Sem isto, os segundos pendentes são perdidos ao fechar/esconder a aba.
    const onHide = () => flush()
    window.addEventListener('pagehide', onHide)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.clearInterval(tick)
      window.clearInterval(flushTimer)
      window.removeEventListener('pagehide', onHide)
      document.removeEventListener('visibilitychange', onHide)
      flush()
    }
  }, [flush])

  const value = useMemo<NavigationStatsCtx>(() => ({
    recentModules,
    visitCounts,
    recordVisit,
    usageSecondsToday: usageByDay[todayKey()] ?? 0,
  }), [recentModules, visitCounts, recordVisit, usageByDay])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useNavigationStats() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useNavigationStats deve ser usado dentro de NavigationStatsProvider')
  return ctx
}
