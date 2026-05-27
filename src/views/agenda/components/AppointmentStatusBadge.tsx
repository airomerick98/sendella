import type { AgendaStatus } from '@/core/types/appointment'

const STYLES: Record<AgendaStatus, string> = {
  PENDING:     'bg-yellow-100 text-yellow-700',
  WAITING:     'bg-blue-100 text-blue-700',
  CANCELLED:   'bg-red-100 text-red-700',
  COMPLETED:   'bg-green-100 text-green-700',
  RESCHEDULED: 'bg-purple-100 text-purple-700',
}

const LABELS: Record<AgendaStatus, string> = {
  PENDING:     'Pendiente',
  WAITING:     'En espera',
  CANCELLED:   'Anulada',
  COMPLETED:   'Completada',
  RESCHEDULED: 'Reagendada',
}

interface Props {
  status: AgendaStatus
}

export const AppointmentStatusBadge = ({ status }: Props) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${STYLES[status]}`}>
    {LABELS[status]}
  </span>
)
