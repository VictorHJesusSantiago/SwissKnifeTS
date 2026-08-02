import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { FavoriteItem, ModuleId } from '../types'

interface FavoritesCtx {
  favorites: FavoriteItem[]
  isFavorite: (module: ModuleId, id: string) => boolean
  toggleFavorite: (item: FavoriteItem) => void
}

const Ctx = createContext<FavoritesCtx | null>(null)

/** Teto da lista de favoritos; o mais antigo cai fora ao exceder. */
const MAX_FAVORITES = 30

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteItem[]>('opsphere-favorites', [])

  const isFavorite = useCallback(
    (module: ModuleId, id: string) => favorites.some(f => f.module === module && f.id === id),
    [favorites],
  )
  const toggleFavorite = useCallback((item: FavoriteItem) => setFavorites(list =>
    list.some(f => f.module === item.module && f.id === item.id)
      ? list.filter(f => !(f.module === item.module && f.id === item.id))
      : [item, ...list].slice(0, MAX_FAVORITES)), [setFavorites])

  const value = useMemo<FavoritesCtx>(
    () => ({ favorites, isFavorite, toggleFavorite }),
    [favorites, isFavorite, toggleFavorite],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useFavorites() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider')
  return ctx
}
