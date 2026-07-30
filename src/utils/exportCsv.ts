/** Characters that make a spreadsheet treat a cell as a formula (CSV injection / CWE-1236). */
const FORMULA_TRIGGERS = ['=', '+', '@', '\t', '\r']

/** Neutraliza células que o Excel/Sheets interpretaria como fórmula, sem quebrar números negativos. */
function neutralizeFormula(value: string): string {
  if (value === '') return value
  const isNegativeNumber = /^-\d/.test(value) && Number.isFinite(Number(value))
  if (isNegativeNumber) return value
  return FORMULA_TRIGGERS.includes(value[0]) || value[0] === '-' ? `'${value}` : value
}

function escapeCell(value: unknown): string {
  const str = neutralizeFormula(String(value ?? ''))
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
}

export function exportCsv<T extends object>(filename: string, rows: readonly T[]) {
  if (rows.length === 0) return
  const headers = Object.keys(rows[0])
  const csv = [
    headers.join(','),
    ...rows.map(row => headers.map(header => escapeCell((row as Record<string, unknown>)[header])).join(',')),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename.endsWith('.csv') ? filename : `${filename}.csv`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  // Revogar de imediato aborta o download em alguns navegadores; adiar um tick é suficiente.
  setTimeout(() => URL.revokeObjectURL(url), 0)
}
