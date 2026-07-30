import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  it('usa o valor inicial quando a chave não existe', () => {
    const { result } = renderHook(() => useLocalStorage('opsphere-x', 'padrão'))
    expect(result.current[0]).toBe('padrão')
  })

  it('lê o valor já persistido em vez do inicial', () => {
    localStorage.setItem('opsphere-x', JSON.stringify('salvo'))
    const { result } = renderHook(() => useLocalStorage('opsphere-x', 'padrão'))
    expect(result.current[0]).toBe('salvo')
  })

  it('cai no valor inicial quando o conteúdo persistido está corrompido', () => {
    localStorage.setItem('opsphere-x', '{não é json')
    const { result } = renderHook(() => useLocalStorage('opsphere-x', 'padrão'))
    expect(result.current[0]).toBe('padrão')
  })

  it('persiste as atualizações', () => {
    const { result } = renderHook(() => useLocalStorage('opsphere-x', 0))
    act(() => result.current[1](42))
    expect(result.current[0]).toBe(42)
    expect(localStorage.getItem('opsphere-x')).toBe('42')
  })

  it('aceita updater funcional', () => {
    const { result } = renderHook(() => useLocalStorage('opsphere-n', 1))
    act(() => result.current[1](n => n + 1))
    expect(result.current[0]).toBe(2)
  })

  it('não derruba o render quando a quota do storage estoura', () => {
    // Regressão: `setItem` sem try/catch propagava a exceção pelo useEffect e quebrava a árvore.
    const { result } = renderHook(() => useLocalStorage('opsphere-quota', 'a'))
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError', 'QuotaExceededError')
    })
    expect(() => act(() => result.current[1]('b'))).not.toThrow()
    // O estado em memória continua correto mesmo sem conseguir persistir.
    expect(result.current[0]).toBe('b')
  })

  it('mantém chaves distintas independentes', () => {
    const a = renderHook(() => useLocalStorage('opsphere-a', 'a'))
    const b = renderHook(() => useLocalStorage('opsphere-b', 'b'))
    act(() => a.result.current[1]('mudou'))
    expect(b.result.current[0]).toBe('b')
  })
})
