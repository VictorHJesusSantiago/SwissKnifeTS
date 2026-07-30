import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useUIPrefs } from './UIPrefsContext'
import { playBeep } from '../utils/sound'
import type { NotificationItem, Severity } from '../types'

type Toast = NotificationItem

interface NotificationCtx {
  notifications: NotificationItem[]
  unreadCount: number
  addNotification: (title: string, message: string, tone?: Severity) => void
  markRead: (id: string) => void
  markAllRead: () => void
  clearAll: () => void
  toasts: Toast[]
  dismissToast: (id: string) => void
}

const Ctx = createContext<NotificationCtx | null>(null)

const TOAST_TTL_MS = 5_000
const MAX_NOTIFICATIONS = 50

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useLocalStorage<NotificationItem[]>('opsphere-notifications', [
    { id: 'n1', title: 'Pipeline falhou', message: 'web-storefront falhou nos testes na branch main.', tone: 'critical', time: 'há 18 min', read: false },
    { id: 'n2', title: 'Vulnerabilidade crítica', message: 'CVE-2026-3182 detectada em checkout-api.', tone: 'critical', time: 'há 1 h', read: false },
    { id: 'n3', title: 'Namespace provisionado', message: 'staging-payments está pronto para uso.', tone: 'healthy', time: 'há 3 h', read: true },
  ])
  const [toasts, setToasts] = useState<Toast[]>([])
  const { soundEnabled } = useUIPrefs()
  // `Date.now()` sozinho colide quando duas notificações são criadas no mesmo milissegundo,
  // gerando chaves React duplicadas e toasts que se dispensam mutuamente.
  const sequence = useRef(0)
  const dismissTimers = useRef<number[]>([])

  useEffect(() => {
    const timers = dismissTimers
    return () => { timers.current.forEach(window.clearTimeout); timers.current = [] }
  }, [])

  const addNotification = useCallback<NotificationCtx['addNotification']>((title, message, tone = 'info') => {
    const item: NotificationItem = { id: `n${Date.now()}-${sequence.current++}`, title, message, tone, time: 'agora', read: false }
    setNotifications(list => [item, ...list].slice(0, MAX_NOTIFICATIONS))
    setToasts(list => [...list, item])
    if (soundEnabled) playBeep(tone)
    const timer = window.setTimeout(() => {
      setToasts(list => list.filter(t => t.id !== item.id))
      dismissTimers.current = dismissTimers.current.filter(id => id !== timer)
    }, TOAST_TTL_MS)
    dismissTimers.current.push(timer)
  }, [setNotifications, soundEnabled])

  const markRead = useCallback((id: string) => setNotifications(list => list.map(n => n.id === id ? { ...n, read: true } : n)), [setNotifications])
  const markAllRead = useCallback(() => setNotifications(list => list.map(n => ({ ...n, read: true }))), [setNotifications])
  const clearAll = useCallback(() => setNotifications([]), [setNotifications])
  const dismissToast = useCallback((id: string) => setToasts(list => list.filter(t => t.id !== id)), [])

  const value = useMemo<NotificationCtx>(() => ({
    notifications,
    unreadCount: notifications.filter(n => !n.read).length,
    addNotification,
    markRead,
    markAllRead,
    clearAll,
    toasts,
    dismissToast,
  }), [notifications, addNotification, markRead, markAllRead, clearAll, toasts, dismissToast])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useNotifications() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useNotifications deve ser usado dentro de NotificationProvider')
  return ctx
}
