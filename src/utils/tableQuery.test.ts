import { describe, expect, it } from 'vitest'
import { matchesQuery, nextSort, normalizeText, sortItems, type SortSpec } from './tableQuery'

describe('nextSort', () => {
  it('primeiro clique numa coluna ordena ascendente', () => {
    expect(nextSort(null, 'cvss')).toEqual({ key: 'cvss', dir: 1 })
  })

  it('segundo clique inverte para descendente', () => {
    expect(nextSort({ key: 'cvss', dir: 1 }, 'cvss')).toEqual({ key: 'cvss', dir: -1 })
  })

  it('terceiro clique remove a ordenação', () => {
    expect(nextSort({ key: 'cvss', dir: -1 }, 'cvss')).toBeNull()
  })

  it('clicar em outra coluna recomeça o ciclo nela, ascendente', () => {
    expect(nextSort({ key: 'cvss', dir: -1 }, 'due')).toEqual({ key: 'due', dir: 1 })
  })

  it('o ciclo completo volta ao início', () => {
    let sort: SortSpec<'a'> | null = null
    sort = nextSort(sort, 'a'); expect(sort).toEqual({ key: 'a', dir: 1 })
    sort = nextSort(sort, 'a'); expect(sort).toEqual({ key: 'a', dir: -1 })
    sort = nextSort(sort, 'a'); expect(sort).toBeNull()
  })
})

describe('normalizeText', () => {
  it('remove acentos e caixa', () => {
    expect(normalizeText('Crítica')).toBe('critica')
    expect(normalizeText('MÉDIA')).toBe('media')
    expect(normalizeText('ação')).toBe('acao')
  })
})

describe('matchesQuery', () => {
  it('consulta vazia casa com tudo', () => {
    expect(matchesQuery('qualquer coisa', '')).toBe(true)
    expect(matchesQuery('qualquer coisa', '   ')).toBe(true)
  })

  it('ignora caixa', () => {
    expect(matchesQuery('CVE-2026-1234', 'cve-2026')).toBe(true)
  })

  it('ignora acentos nos dois lados', () => {
    // Antes da extração a busca era `.toLowerCase().includes()`, que falhava neste caso.
    expect(matchesQuery('Severidade Crítica', 'critica')).toBe(true)
    expect(matchesQuery('Severidade Critica', 'crítica')).toBe(true)
  })

  it('não casa quando o termo está ausente', () => {
    expect(matchesQuery('openssl', 'log4j')).toBe(false)
  })
})

describe('sortItems', () => {
  const items = [
    { id: 'a', n: 2 },
    { id: 'b', n: 1 },
    { id: 'c', n: 2 },
  ]
  const valueOf = (item: { n: number }) => item.n

  it('sem spec devolve a ordem original', () => {
    expect(sortItems(items, null, valueOf).map(i => i.id)).toEqual(['a', 'b', 'c'])
  })

  it('ordena ascendente e descendente', () => {
    expect(sortItems(items, { key: 'n', dir: 1 }, valueOf).map(i => i.id)).toEqual(['b', 'a', 'c'])
    expect(sortItems(items, { key: 'n', dir: -1 }, valueOf).map(i => i.id)).toEqual(['a', 'c', 'b'])
  })

  it('é estável: empates preservam a ordem original', () => {
    // 'a' e 'c' têm o mesmo valor; 'a' deve continuar antes de 'c'.
    expect(sortItems(items, { key: 'n', dir: 1 }, valueOf).map(i => i.id)).toEqual(['b', 'a', 'c'])
  })

  it('nunca muta o array de entrada', () => {
    const original = [...items]
    sortItems(items, { key: 'n', dir: -1 }, valueOf)
    expect(items).toEqual(original)
  })

  it('lida com lista vazia', () => {
    expect(sortItems([], { key: 'n', dir: 1 }, valueOf)).toEqual([])
  })
})
