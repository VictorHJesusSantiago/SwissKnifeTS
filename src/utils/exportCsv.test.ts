import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { exportCsv } from './exportCsv'

/** Captura o conteúdo do Blob passado para createObjectURL, que é o CSV final gerado. */
function captureCsv(): () => string {
  let captured = ''
  vi.spyOn(URL, 'createObjectURL').mockImplementation((blob: Blob | MediaSource) => {
    // O jsdom não resolve blob.text() de forma síncrona; lemos a parte interna do Blob.
    void (blob as Blob).text().then(text => { captured = text })
    return 'blob:mock'
  })
  return () => captured
}

describe('exportCsv', () => {
  beforeEach(() => {
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)
  })
  afterEach(() => vi.restoreAllMocks())

  it('não faz nada quando não há linhas', () => {
    const createSpy = vi.spyOn(URL, 'createObjectURL')
    exportCsv('vazio', [])
    expect(createSpy).not.toHaveBeenCalled()
  })

  it('neutraliza células que o Excel interpretaria como fórmula (CSV injection)', async () => {
    const read = captureCsv()
    exportCsv('inject', [{ nome: '=HYPERLINK("http://evil","clique")', nota: 10 }])
    await vi.waitFor(() => expect(read()).not.toBe(''))
    const [, dataRow] = read().split('\n')
    // A célula precisa começar com o apóstrofo de escape, nunca com '='.
    expect(dataRow.startsWith('"\'=HYPERLINK')).toBe(true)
  })

  it('preserva números negativos legítimos sem prefixo de escape', async () => {
    const read = captureCsv()
    exportCsv('negativos', [{ delta: '-42' }])
    await vi.waitFor(() => expect(read()).not.toBe(''))
    expect(read().split('\n')[1]).toBe('-42')
  })

  it('escapa aspas e vírgulas conforme RFC 4180', async () => {
    const read = captureCsv()
    exportCsv('quotes', [{ texto: 'a,b "c"' }])
    await vi.waitFor(() => expect(read()).not.toBe(''))
    expect(read().split('\n')[1]).toBe('"a,b ""c"""')
  })
})
