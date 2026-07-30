import { describe, expect, it } from 'vitest'
import { blastRadius, detectCycle, linkEndId, linkKey } from './graphAnalysis'
import type { GraphLink, GraphNode } from '../types'

const node = (id: string): GraphNode => ({ id, group: 'test' })

describe('linkEndId', () => {
  it('aceita id cru ou nó já resolvido pela simulação do D3', () => {
    expect(linkEndId('a')).toBe('a')
    expect(linkEndId({ id: 'b' })).toBe('b')
  })
})

describe('detectCycle', () => {
  it('não reporta ciclo em um DAG', () => {
    const nodes = ['a', 'b', 'c'].map(node)
    const links: GraphLink[] = [{ source: 'a', target: 'b' }, { source: 'b', target: 'c' }]
    expect(detectCycle(nodes, links).hasCycle).toBe(false)
  })

  it('encontra o ciclo e marca seus nós e arestas', () => {
    const nodes = ['a', 'b', 'c'].map(node)
    const links: GraphLink[] = [
      { source: 'a', target: 'b' },
      { source: 'b', target: 'c' },
      { source: 'c', target: 'a' },
    ]
    const result = detectCycle(nodes, links)
    expect(result.hasCycle).toBe(true)
    expect([...result.cycleNodes].sort()).toEqual(['a', 'b', 'c'])
    expect(result.cycleLinks.has(linkKey('c', 'a'))).toBe(true)
  })

  it('não contamina componentes acíclicos varridos depois de um ciclo (regressão)', () => {
    // 'a→b→a' é um ciclo; 'x→y' é um ramo independente e limpo. O backtracking incompleto
    // deixava 'a'/'b' presos em onStack e fazia a varredura seguinte inventar ciclos.
    const nodes = ['a', 'b', 'x', 'y'].map(node)
    const links: GraphLink[] = [
      { source: 'a', target: 'b' },
      { source: 'b', target: 'a' },
      { source: 'x', target: 'y' },
    ]
    const result = detectCycle(nodes, links)
    expect(result.cycleNodes.has('x')).toBe(false)
    expect(result.cycleNodes.has('y')).toBe(false)
  })

  it('detecta ciclos em componentes desconexos distintos', () => {
    const nodes = ['a', 'b', 'x', 'y'].map(node)
    const links: GraphLink[] = [
      { source: 'a', target: 'b' }, { source: 'b', target: 'a' },
      { source: 'x', target: 'y' }, { source: 'y', target: 'x' },
    ]
    expect([...detectCycle(nodes, links).cycleNodes].sort()).toEqual(['a', 'b', 'x', 'y'])
  })

  it('trata auto-referência como ciclo', () => {
    expect(detectCycle([node('a')], [{ source: 'a', target: 'a' }]).hasCycle).toBe(true)
  })
})

describe('blastRadius', () => {
  it('retorna todos os dependentes transitivos, não o próprio nó', () => {
    // c depende de b, que depende de a: derrubar 'a' afeta b e c.
    const links: GraphLink[] = [{ source: 'b', target: 'a' }, { source: 'c', target: 'b' }]
    const affected = blastRadius('a', links)
    expect([...affected].sort()).toEqual(['b', 'c'])
    expect(affected.has('a')).toBe(false)
  })

  it('termina em grafos cíclicos em vez de repetir indefinidamente', () => {
    const links: GraphLink[] = [{ source: 'a', target: 'b' }, { source: 'b', target: 'a' }]
    expect([...blastRadius('a', links)].sort()).toEqual(['a', 'b'])
  })

  it('retorna conjunto vazio para nó sem dependentes', () => {
    expect(blastRadius('solo', [{ source: 'b', target: 'a' }]).size).toBe(0)
  })
})
