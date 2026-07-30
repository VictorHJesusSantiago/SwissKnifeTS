import { Download } from 'lucide-react'
import { exportCsv } from '../../utils/exportCsv'

export function ExportCsvButton<T extends object>({ filename, rows, label = 'Exportar CSV' }: { filename: string; rows: readonly T[]; label?: string }) {
  return <button className="button button--tiny" onClick={() => exportCsv(filename, rows)} disabled={rows.length === 0}>
    <Download size={12}/> {label}
  </button>
}
