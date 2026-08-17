import { describe, expect, it } from 'vitest'
import { translations, type Lang } from './translations'


const LANGS = Object.keys(translations) as Lang[]
const REFERENCE: Lang = 'pt'

describe('paridade de chaves entre idiomas', () => {
  it.each(LANGS.filter(l => l !== REFERENCE))('%s tem exatamente as mesmas chaves que pt', lang => {
    const reference = Object.keys(translations[REFERENCE]).sort()
    const target = Object.keys(translations[lang]).sort()

    const missing = reference.filter(k => !(k in translations[lang]))
    const extra = target.filter(k => !(k in translations[REFERENCE]))

    expect({ missing, extra }).toEqual({ missing: [], extra: [] })
  })
})

describe('qualidade das traduções', () => {
  it.each(LANGS)('%s não tem valores vazios', lang => {
    const empty = Object.entries(translations[lang])
      .filter(([, value]) => typeof value !== 'string' || value.trim() === '')
      .map(([key]) => key)
    expect(empty).toEqual([])
  })

  it('en não deixou strings idênticas ao pt em textos longos', () => {
    const untranslated = Object.keys(translations.pt).filter(key => {
      const k = key as keyof typeof translations.pt
      const pt = translations.pt[k] as string
      const en = translations.en[k] as string
      return pt === en && pt.trim().split(/\s+/).length >= 5
    })
    expect(untranslated).toEqual([])
  })
})
