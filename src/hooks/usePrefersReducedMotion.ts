import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/** Lê a preferência do sistema de forma síncrona, para o primeiro render já estar correto. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia(QUERY).matches
}

/** Acompanha `prefers-reduced-motion` e re-renderiza quando o usuário muda a preferência
 * do sistema sem recarregar a página. Use para animações dirigidas por JS; as animações
 * puramente em CSS já são tratadas pelo bloco @media em src/styles/global.css. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion)

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const media = window.matchMedia(QUERY)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', onChange)
    setReduced(media.matches)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}
