import { Button } from '@/shared/ui/button'
import type { Appointment } from '@/core/types/appointment'

interface Props {
  appointment: Appointment
  onAttendance: (id: number) => void
  onCancel: (appointment: Appointment) => void
  onReschedule: (appointment: Appointment) => void
}

export const AppointmentRowActions = ({
  appointment,
  onAttendance,
  onCancel,
  onReschedule,
}: Props) => {
  if (appointment.status !== 'PENDING') return null

  return (
    <div className="flex items-center justify-end gap-2">
      <Button size="sm" variant="secondary" onClick={() => onAttendance(appointment.id)}>
        Registrar asistencia
      </Button>

      <Button size="sm" variant="outline" onClick={() => onReschedule(appointment)}>
        Reagendar
      </Button>

      <Button size="sm" variant="danger" onClick={() => onCancel(appointment)}>
        Anular
      </Button>
    </div>
  )
}
