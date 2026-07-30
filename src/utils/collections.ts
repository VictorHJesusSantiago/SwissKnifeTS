/** Retorna um novo Set com `item` alternado (adicionado se ausente, removido se presente).
 * Nunca muta o Set recebido — seguro para usar direto em updaters de useState. */
export function toggleInSet<T>(source: ReadonlySet<T>, item: T): Set<T> {
  const next = new Set(source)
  if (next.has(item)) next.delete(item)
  else next.add(item)
  return next
}
