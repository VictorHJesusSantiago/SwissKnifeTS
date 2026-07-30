const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

/** Escapa um valor antes de interpolá-lo em HTML montado como string.
 * O React escapa por padrão, mas relatórios exportados são concatenados na mão — sem isto,
 * qualquer campo editável do domínio vira um vetor de injeção no documento gerado. */
export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, char => HTML_ENTITIES[char])
}

/** Abre um documento gerado localmente em nova aba, sem dar `window.opener` à página aberta
 * (reverse tabnabbing). Retorna false quando o bloqueador de pop-ups impediu a abertura. */
export function openInNewTab(url: string): boolean {
  const opened = window.open(url, '_blank', 'noopener,noreferrer')
  if (opened) opened.opener = null
  return opened !== null
}
