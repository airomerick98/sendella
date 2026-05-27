export const STATUS_FILTER_OPTIONS = [
  { value: 'ALL', label: 'Todos los estados' },
  { value: 'PENDING', label: 'Pendiente' },
  { value: 'WAITING', label: 'En espera' },
  { value: 'COMPLETED', label: 'Completada' },
  { value: 'CANCELLED', label: 'Anulada' },
  { value: 'RESCHEDULED', label: 'Reagendada' },
]

export const CANCEL_REASON_OPTIONS = [
  { value: '', label: 'Seleccionar motivo' },
  { value: 'CLIENT_CANCELLED', label: 'Cliente canceló' },
  { value: 'LOCAL_ISSUE', label: 'Inconveniente en el local' },
  { value: 'OTHER', label: 'Otros' },
]
