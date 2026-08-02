import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export type AccentColor = 'teal' | 'blue' | 'violet' | 'amber' | 'rose'

interface UIPrefsCtx {
  highContrast: boolean
  toggleHighContrast: () => void
  presentationMode: boolean
  togglePresentationMode: () => void
  readingMode: boolean
  toggleReadingMode: () => void
  uiScale: number
  setUiScale: (n: number) => void
  accentColor: AccentColor
  setAccentColor: (c: AccentColor) => void
  keyboardOnly: boolean
  toggleKeyboardOnly: () => void
  verbose: boolean
  toggleVerbose: () => void
  soundEnabled: boolean
  toggleSound: () => void
  anonymizeMode: boolean
  toggleAnonymize: () => void
  watermarkEnabled: boolean
  toggleWatermark: () => void
}

const Ctx = createContext<UIPrefsCtx | null>(null)

export const accentColors: Record<AccentColor, string> = {
  teal: '#6ce5c4',
  blue: '#8097ff',
  violet: '#b98aff',
  amber: '#f8c56a',
  rose: '#ff8fa3',
}

export function UIPrefsProvider({ children }: { children: ReactNode }) {
  const [highContrast, setHighContrast] = useLocalStorage('opsphere-high-contrast', false)
  const [presentationMode, setPresentationMode] = useLocalStorage('opsphere-presentation-mode', false)
  const [readingMode, setReadingMode] = useLocalStorage('opsphere-reading-mode', false)
  const [uiScale, setUiScale] = useLocalStorage('opsphere-ui-scale', 100)
  const [accentColor, setAccentColor] = useLocalStorage<AccentColor>('opsphere-accent-color', 'teal')
  const [keyboardOnly, setKeyboardOnly] = useLocalStorage('opsphere-keyboard-only', false)
  const [verbose, setVerbose] = useLocalStorage('opsphere-verbose', false)
  const [soundEnabled, setSoundEnabled] = useLocalStorage('opsphere-sound-enabled', false)
  const [anonymizeMode, setAnonymizeMode] = useLocalStorage('opsphere-anonymize-mode', false)
  const [watermarkEnabled, setWatermarkEnabled] = useLocalStorage('opsphere-watermark-enabled', false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('high-contrast', highContrast)
    root.classList.toggle('presentation-mode', presentationMode)
    root.classList.toggle('reading-mode', readingMode)
    root.classList.toggle('keyboard-only', keyboardOnly)
    root.classList.toggle('anonymize-mode', anonymizeMode)
    root.classList.toggle('watermark-mode', watermarkEnabled)
    root.style.setProperty('--ui-scale', String(uiScale / 100))
    root.style.setProperty('--accent', accentColors[accentColor])
  }, [highContrast, presentationMode, readingMode, uiScale, accentColor, keyboardOnly, anonymizeMode, watermarkEnabled])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') { e.preventDefault(); setPresentationMode(v => !v) }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [setPresentationMode])

  // Os setters do useLocalStorage são estáveis (vêm do useState), então cada toggle só precisa
  // ser criado uma vez. Sem isto, os 10 toggles eram funções novas a cada render e o value do
  // contexto mudava sempre — invalidando todos os consumidores de preferências de UI.
  const toggleHighContrast = useCallback(() => setHighContrast(v => !v), [setHighContrast])
  const togglePresentationMode = useCallback(() => setPresentationMode(v => !v), [setPresentationMode])
  const toggleReadingMode = useCallback(() => setReadingMode(v => !v), [setReadingMode])
  const toggleKeyboardOnly = useCallback(() => setKeyboardOnly(v => !v), [setKeyboardOnly])
  const toggleVerbose = useCallback(() => setVerbose(v => !v), [setVerbose])
  const toggleSound = useCallback(() => setSoundEnabled(v => !v), [setSoundEnabled])
  const toggleAnonymize = useCallback(() => setAnonymizeMode(v => !v), [setAnonymizeMode])
  const toggleWatermark = useCallback(() => setWatermarkEnabled(v => !v), [setWatermarkEnabled])

  const value = useMemo<UIPrefsCtx>(() => ({
    highContrast, toggleHighContrast,
    presentationMode, togglePresentationMode,
    readingMode, toggleReadingMode,
    uiScale, setUiScale,
    accentColor, setAccentColor,
    keyboardOnly, toggleKeyboardOnly,
    verbose, toggleVerbose,
    soundEnabled, toggleSound,
    anonymizeMode, toggleAnonymize,
    watermarkEnabled, toggleWatermark,
  }), [
    highContrast, toggleHighContrast, presentationMode, togglePresentationMode,
    readingMode, toggleReadingMode, uiScale, setUiScale, accentColor, setAccentColor,
    keyboardOnly, toggleKeyboardOnly, verbose, toggleVerbose, soundEnabled, toggleSound,
    anonymizeMode, toggleAnonymize, watermarkEnabled, toggleWatermark,
  ])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useUIPrefs() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useUIPrefs deve ser usado dentro de UIPrefsProvider')
  return ctx
}
