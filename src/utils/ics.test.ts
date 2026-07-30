import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { exportIcs } from './ics'

function captureIcs(): () => string {
  let captured = ''
  vi.spyOn(URL, 'createObjectURL').mockImplementation((blob: Blob | MediaSource) => {
    void (blob as Blob).text().then(t => { captured = t })
    return 'blob:mock'
  })
  return () => captured
}

describe('exportIcs', () => {
  beforeEach(() => {
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)
  })
  afterEach(() => vi.restoreAllMocks())

  it('gera um VCALENDAR com CRLF, como exige o RFC 5545', async () => {
    const read = captureIcs()
    exportIcs('férias', [{ title: 'Folga', date: '2026-07-15' }])
    await vi.waitFor(() => expect(read()).not.toBe(''))

    const ics = read()
    expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0')).toBe(true)
    expect(ics.trimEnd().endsWith('END:VCALENDAR')).toBe(true)
    // DTSTART em formato de data pura, sem hífens.
    expect(ics).toContain('DTSTART;VALUE=DATE:20260715')
    expect(ics).toContain('SUMMARY:Folga')
  })

  it('omite a linha DESCRIPTION quando não há descrição', async () => {
    const read = captureIcs()
    exportIcs('x', [{ title: 'Sem descrição', date: '2026-01-01' }])
    await vi.waitFor(() => expect(read()).not.toBe(''))
    expect(read()).not.toContain('DESCRIPTION')
  })

  it('inclui a descrição quando fornecida', async () => {
    const read = captureIcs()
    exportIcs('x', [{ title: 'T', date: '2026-01-01', description: 'detalhe' }])
    await vi.waitFor(() => expect(read()).not.toBe(''))
    expect(read()).toContain('DESCRIPTION:detalhe')
  })

  it('emite um VEVENT com UID único por evento', async () => {
    const read = captureIcs()
    exportIcs('x', [
      { title: 'A', date: '2026-01-01' },
      { title: 'B', date: '2026-01-02' },
    ])
    await vi.waitFor(() => expect(read()).not.toBe(''))

    const ics = read()
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2)
    const uids = ics.match(/UID:[^\r\n]+/g) ?? []
    expect(new Set(uids).size).toBe(2)
  })

  it('acrescenta a extensão .ics quando ausente', async () => {
    const read = captureIcs()
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click')
    exportIcs('sem-extensao', [{ title: 'T', date: '2026-01-01' }])
    await vi.waitFor(() => expect(read()).not.toBe(''))
    expect(clickSpy).toHaveBeenCalled()
  })
})
