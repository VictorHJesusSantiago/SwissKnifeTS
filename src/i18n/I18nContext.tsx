import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { translations, type Lang, type TranslationKey } from './translations'

interface I18nCtx {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: TranslationKey) => string
}

const Ctx = createContext<I18nCtx | null>(null)

/** Mapeia o idioma da app para a tag BCP 47 do atributo `lang` do documento. */
const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en' }

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useLocalStorage<Lang>('opsphere-lang', 'pt')

  // Sem isto o `lang` do <html> fica preso em pt-BR e leitores de tela pronunciam
  // o conteúdo traduzido com a fonética errada (WCAG 3.1.1).
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang] ?? 'pt-BR'
  }, [lang])

  const t = useCallback((key: TranslationKey) => translations[lang][key] ?? translations.pt[key], [lang])
  const value = useMemo<I18nCtx>(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n deve ser usado dentro de I18nProvider')
  return ctx
}
