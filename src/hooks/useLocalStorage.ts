import { useEffect, useRef, useState } from 'react'

const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('opsphere-sync') : null

interface SyncMessage {
  key: string
  value: unknown
  /** Identifica a aba de origem: sem isto, uma aba reagiria à própria mensagem. */
  origin: string
}

/** Id desta aba. `crypto.randomUUID` não existe em contextos inseguros nem em jsdom antigo. */
const TAB_ID = typeof crypto !== 'undefined' && 'randomUUID' in crypto
  ? crypto.randomUUID()
  : `tab-${Date.now()}-${Math.random().toString(36).slice(2)}`

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) as T : initial
    } catch { return initial }
  })
  // Guarda o último valor recebido de outra aba para não reemiti-lo em eco.
  const lastSynced = useRef<unknown>(undefined)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Quota estourada ou storage bloqueado (modo privado/iframe): o estado em memória
      // continua válido, então degradamos silenciosamente em vez de derrubar o render.
      return
    }
    // Só publica mudanças originadas nesta aba.
    if (channel && !Object.is(lastSynced.current, value)) {
      channel.postMessage({ key, value, origin: TAB_ID } satisfies SyncMessage)
    }
  }, [key, value])

  useEffect(() => {
    if (!channel) return
    const handler = (event: MessageEvent<SyncMessage>) => {
      if (event.data?.key !== key || event.data.origin === TAB_ID) return
      lastSynced.current = event.data.value
      setValue(event.data.value as T)
    }
    channel.addEventListener('message', handler)
    return () => channel.removeEventListener('message', handler)
  }, [key])

  return [value, setValue] as const
}
