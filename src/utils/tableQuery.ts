/** Utilitários puros de busca/ordenação de tabelas.
 *
 * Vivem aqui, e não dentro das páginas, porque são a lógica que de fato pode dar errado
 * (ordenação instável, ciclo de ordenação quebrado, busca sensível a acento) e porque `utils/`
 * é o que o gate de cobertura protege. As páginas ficam só com estado e apresentação. */

export type SortDirection = 1 | -1

export interface SortSpec<K extends string> {
  key: K
  dir: SortDirection
}

/** Ciclo de ordenação de um cabeçalho clicável: sem ordem → ascendente → descendente → sem ordem.
 * Clicar em outra coluna recomeça o ciclo nela. */
export function nextSort<K extends string>(current: SortSpec<K> | null, key: K): SortSpec<K> | null {
  if (current?.key !== key) return { key, dir: 1 }
  return current.dir === 1 ? { key, dir: -1 } : null
}

/** Remove acentos e caixa para comparação. "Crítica" casa com "critica". */
export function normalizeText(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

/** Busca por substring, insensível a caixa e acento. Consulta vazia casa com tudo. */
export function matchesQuery(haystack: string, query: string): boolean {
  const needle = normalizeText(query.trim())
  if (!needle) return true
  return normalizeText(haystack).includes(needle)
}

/** Ordena uma cópia (nunca muta a entrada) usando o valor extraído por `valueOf`.
 * `Array.prototype.sort` já é estável no ES2019+, então itens equivalentes preservam a ordem
 * original — é isso que evita que a tabela "pule" ao reordenar. */
export function sortItems<T, K extends string>(
  items: readonly T[],
  sort: SortSpec<K> | null,
  valueOf: (item: T, key: K) => string | number,
): T[] {
  if (!sort) return [...items]
  const { key, dir } = sort
  return [...items].sort((a, b) => {
    const av = valueOf(a, key)
    const bv = valueOf(b, key)
    if (av < bv) return -dir
    if (av > bv) return dir
    return 0
  })
}
