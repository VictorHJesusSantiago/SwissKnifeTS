import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { AuditEntry } from '../types'
import { useCurrentUser } from './CurrentUserContext'

interface AuditCtx {
  entries: AuditEntry[]
  logAction: (action: string, detail: string) => void
  clear: () => void
}

const Ctx = createContext<AuditCtx | null>(null)

/** Teto do log de auditoria mantido no localStorage. */
const MAX_AUDIT_ENTRIES = 200

export function AuditProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useLocalStorage<AuditEntry[]>('opsphere-audit', [])
  const { user } = useCurrentUser()

  const logAction = useCallback((action: string, detail: string) => {
    const entry: AuditEntry = {
      id: `a${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
      action,
      detail,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      actor: user.name,
    }
    setEntries(list => [entry, ...list].slice(0, MAX_AUDIT_ENTRIES))
  }, [setEntries, user.name])

  const clear = useCallback(() => setEntries([]), [setEntries])

  const value = useMemo<AuditCtx>(() => ({ entries, logAction, clear }), [entries, logAction, clear])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAudit() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAudit deve ser usado dentro de AuditProvider')
  return ctx
}
