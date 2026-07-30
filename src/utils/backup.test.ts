import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearAllData, exportBackup, importBackup } from './backup'

/** Lê o JSON serializado no Blob entregue a createObjectURL. */
function captureBlob(): () => string {
  let captured = ''
  vi.spyOn(URL, 'createObjectURL').mockImplementation((blob: Blob | MediaSource) => {
    void (blob as Blob).text().then(t => { captured = t })
    return 'blob:mock'
  })
  return () => captured
}

describe('backup', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)
  })
  afterEach(() => vi.restoreAllMocks())

  it('exporta apenas as chaves com o prefixo opsphere-', async () => {
    localStorage.setItem('opsphere-theme', JSON.stringify('light'))
    localStorage.setItem('chave-de-terceiro', JSON.stringify('não deve sair'))
    const read = captureBlob()

    exportBackup()

    await vi.waitFor(() => expect(read()).not.toBe(''))
    const parsed = JSON.parse(read()) as { exportedAt: string; data: Record<string, unknown> }
    expect(parsed.data).toEqual({ 'opsphere-theme': 'light' })
    expect(parsed.exportedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })

  it('ignora valores corrompidos em vez de abortar o backup inteiro', async () => {
    localStorage.setItem('opsphere-bom', JSON.stringify(1))
    localStorage.setItem('opsphere-corrompido', '{isso não é json')
    const read = captureBlob()

    exportBackup()

    await vi.waitFor(() => expect(read()).not.toBe(''))
    const parsed = JSON.parse(read()) as { data: Record<string, unknown> }
    expect(parsed.data).toEqual({ 'opsphere-bom': 1 })
  })

  it('importa restaurando somente chaves com o prefixo esperado', async () => {
    const file = new File([JSON.stringify({
      data: { 'opsphere-lang': 'en', 'malicioso-key': 'ignorar' },
    })], 'b.json', { type: 'application/json' })

    await importBackup(file)

    expect(localStorage.getItem('opsphere-lang')).toBe('"en"')
    expect(localStorage.getItem('malicioso-key')).toBeNull()
  })

  it('rejeita um arquivo sem o campo data', async () => {
    const file = new File([JSON.stringify({ semData: true })], 'b.json')
    await expect(importBackup(file)).rejects.toThrow('Arquivo de backup inválido')
  })

  it('rejeita um arquivo que não é JSON', async () => {
    const file = new File(['isso não é json'], 'b.json')
    await expect(importBackup(file)).rejects.toThrow()
  })

  it('clearAllData remove só as chaves da app', () => {
    localStorage.setItem('opsphere-a', '1')
    localStorage.setItem('outro-app', '2')

    clearAllData()

    expect(localStorage.getItem('opsphere-a')).toBeNull()
    expect(localStorage.getItem('outro-app')).toBe('2')
  })
})
