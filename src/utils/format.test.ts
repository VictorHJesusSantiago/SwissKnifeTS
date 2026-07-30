import { describe, expect, it } from 'vitest'
import { classNames, formatCurrency } from './format'
import { estimateMaintenanceCost } from '../data/assetsExtra'
import { projectDepreciation } from '../data/assetsExtra3'

describe('classNames', () => {
  it('junta apenas valores truthy', () => {
    expect(classNames('a', false, undefined, 'b')).toBe('a b')
  })
  it('retorna string vazia sem argumentos válidos', () => {
    expect(classNames(false, undefined)).toBe('')
  })
})

describe('formatCurrency', () => {
  it('formata em BRL sem casas decimais', () => {
    expect(formatCurrency(1000)).toContain('1.000')
  })
  it('formata zero e negativos sem quebrar', () => {
    expect(formatCurrency(0)).toContain('0')
    expect(formatCurrency(-500)).toContain('500')
  })
})

/* A app representa dinheiro como `number` de reais inteiros, não como centavos. Isso só é seguro
 * porque todo valor derivado é arredondado na origem — caso contrário a aritmética de ponto
 * flutuante vazaria para a exportação CSV, que escreve o número cru (a UI esconderia o problema,
 * pois formatCurrency usa maximumFractionDigits: 0). Estes testes travam essa invariante. */
describe('invariante monetária: valores derivados são inteiros', () => {
  it('estimateMaintenanceCost devolve inteiro mesmo com base que gera fração', () => {
    // 8500 * 0.08 = 680 (exato); 1234 * 0.08 = 98.72 (fracionário)
    for (const value of [8500, 1234, 999, 1, 7777]) {
      expect(Number.isInteger(estimateMaintenanceCost(value))).toBe(true)
    }
  })

  it('projectDepreciation devolve apenas inteiros em toda a projeção', () => {
    const points = projectDepreciation(1234, 0.2, 5)
    expect(points).toHaveLength(6)
    for (const point of points) expect(Number.isInteger(point.value)).toBe(true)
  })

  it('a depreciação nunca fica negativa, mesmo além da vida útil', () => {
    // Com taxa de 20%/ano, o ano 7 daria fator -0.4 sem o clamp.
    const points = projectDepreciation(1000, 0.2, 8)
    for (const point of points) expect(point.value).toBeGreaterThanOrEqual(0)
    // Índice explícito em vez de `.at(-1)`: o lib do tsconfig é ES2020.
    expect(points[points.length - 1].value).toBe(0)
  })

  it('a soma de valor + manutenção continua inteira (o que a exportação CSV escreve)', () => {
    const value = 1234
    expect(Number.isInteger(value + estimateMaintenanceCost(value))).toBe(true)
  })
})
