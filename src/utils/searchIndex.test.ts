import { describe, expect, it } from 'vitest'
import { searchEntities } from './searchIndex'

describe('searchEntities', () => {
  it('retorna vazio para consulta em branco', () => {
    expect(searchEntities('')).toEqual([])
    expect(searchEntities('   ')).toEqual([])
  })

  it('encontra resultados sem diferenciar maiúsculas', () => {
    const lower = searchEntities('api')
    const upper = searchEntities('API')
    expect(lower.length).toBeGreaterThan(0)
    expect(upper).toEqual(lower)
  })

  it('cada resultado aponta para o módulo correspondente ao seu tipo', () => {
    const moduleByType = {
      pipeline: 'pipelines', ticket: 'tickets', vulnerability: 'vulnerabilities', asset: 'assets',
    } as const
    for (const entity of searchEntities('a')) {
      expect(entity.module).toBe(moduleByType[entity.type])
    }
  })

  it('limita a 8 resultados por tipo', () => {
    const counts = new Map<string, number>()
    for (const e of searchEntities('a')) counts.set(e.type, (counts.get(e.type) ?? 0) + 1)
    for (const [, n] of counts) expect(n).toBeLessThanOrEqual(8)
  })

  it('gera ids únicos e prefixados por tipo', () => {
    const results = searchEntities('a')
    expect(new Set(results.map(r => r.id)).size).toBe(results.length)
    for (const r of results) expect(r.id.startsWith(`${r.type}-`)).toBe(true)
  })

  it('não encontra nada para um termo inexistente', () => {
    expect(searchEntities('zzzzzz-termo-improvavel')).toEqual([])
  })
})
