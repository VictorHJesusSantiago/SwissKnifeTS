import { CheckCheck, Info, TriangleAlert, X } from 'lucide-react'
import { useNotifications } from '../../context/NotificationContext'

const icon = { critical: TriangleAlert, warning: TriangleAlert, healthy: CheckCheck, info: Info } as const

export function ToastStack() {
  const { toasts, dismissToast } = useNotifications()
  // aria-live: sem isto, leitores de tela nunca anunciam as notificações (WCAG 4.1.3).
  // Alertas críticos interrompem a leitura atual; o resto é anunciado educadamente.
  return <div className="toast-stack" role="log" aria-live="polite" aria-relevant="additions">
    {toasts.map(t => {
      const Icon = icon[t.tone]
      return <div className={`toast toast--${t.tone}`} key={t.id} role={t.tone === 'critical' ? 'alert' : 'status'}>
        <Icon size={16} aria-hidden="true"/>
        <div><strong>{t.title}</strong><span>{t.message}</span></div>
        <button onClick={() => dismissToast(t.id)} aria-label="Dispensar notificação"><X size={14}/></button>
      </div>
    })}
  </div>
}
