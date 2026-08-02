import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export type Role = 'admin' | 'viewer'

interface RoleCtx {
  role: Role
  setRole: (r: Role) => void
  canEdit: boolean
}

const Ctx = createContext<RoleCtx | null>(null)

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useLocalStorage<Role>('opsphere-role', 'admin')
  const value = useMemo<RoleCtx>(() => ({ role, setRole, canEdit: role === 'admin' }), [role, setRole])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useRole() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useRole deve ser usado dentro de RoleProvider')
  return ctx
}
