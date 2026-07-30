import { afterEach, describe, expect, it, vi } from 'vitest'
import { escapeHtml, openInNewTab } from './html'

describe('escapeHtml', () => {
  it('neutraliza tags para que não sejam executadas no relatório gerado', () => {
    expect(escapeHtml('<script>alert(1)</script>'))
      .toBe('&lt;script&gt;alert(1)&lt;/script&gt;')
  })

  it('escapa aspas usadas para escapar de atributos', () => {
    expect(escapeHtml('" onload="evil()')).toBe('&quot; onload=&quot;evil()')
    expect(escapeHtml("' onload='evil()")).toBe('&#39; onload=&#39;evil()')
  })

  it('escapa & antes das outras entidades, sem duplicar', () => {
    expect(escapeHtml('a & <b>')).toBe('a &amp; &lt;b&gt;')
  })

  it('converte null e undefined em string vazia', () => {
    expect(escapeHtml(null)).toBe('')
    expect(escapeHtml(undefined)).toBe('')
  })
})

describe('openInNewTab', () => {
  afterEach(() => vi.restoreAllMocks())

  it('passa noopener e noreferrer, evitando reverse tabnabbing', () => {
    const fake = { opener: {} } as Window
    const spy = vi.spyOn(window, 'open').mockReturnValue(fake)

    expect(openInNewTab('blob:abc')).toBe(true)

    expect(spy).toHaveBeenCalledWith('blob:abc', '_blank', 'noopener,noreferrer')
    // Defesa em profundidade: alguns navegadores ignoram a feature string.
    expect(fake.opener).toBeNull()
  })

  it('retorna false quando o bloqueador de pop-ups impede a abertura', () => {
    vi.spyOn(window, 'open').mockReturnValue(null)
    expect(openInNewTab('blob:abc')).toBe(false)
  })
})
