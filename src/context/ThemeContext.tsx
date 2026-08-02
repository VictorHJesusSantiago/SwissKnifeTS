import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

type Theme = 'dark' | 'light'
type Density = 'comfortable' | 'compact'

interface ThemeCtx {
  theme: Theme
  toggleTheme: () => void
  density: Density
  setDensity: (d: Density) => void
}

const Ctx = createContext<ThemeCtx | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('opsphere-theme', 'dark')
  const [density, setDensity] = useLocalStorage<Density>('opsphere-density', 'comfortable')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-density', density)
  }, [theme, density])

  const toggleTheme = useCallback(() => setTheme(t => t === 'dark' ? 'light' : 'dark'), [setTheme])

  // Sem useMemo o objeto é novo a cada render deste provider, e como ele é o mais externo da
  // pilha de ~14 providers em App.tsx, todo consumidor de tema re-renderiza junto.
  const value = useMemo<ThemeCtx>(() => ({ theme, toggleTheme, density, setDensity }), [theme, toggleTheme, density, setDensity])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useTheme() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useTheme deve ser usado dentro de ThemeProvider')
  return ctx
}
