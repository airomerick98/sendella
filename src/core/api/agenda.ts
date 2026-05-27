import { api } from '@/core/api/api'
import type {
  Appointment,
  CancelAppointmentPayload,
  RescheduleAppointmentPayload,
} from '@/core/types/appointment'
import { MOCK_APPOINTMENTS } from '@/shared/mocks/appointments'

export const getAppointments = async (date?: string): Promise<Appointment[]> => {
  if (import.meta.env.DEV) {
    return date
      ? MOCK_APPOINTMENTS.filter((a) => a.date === date)
      : MOCK_APPOINTMENTS
  }
  const params = date ? `?date=${date}` : ''
  const response = await api.get<Appointment[]>(`/appointments${params}`)
  return response.data
}

export const registerAttendance = async (id: number): Promise<void> => {
  if (import.meta.env.DEV) return
  await api.patch(`/appointments/${id}/attendance`)
}

export const cancelAppointment = async (
  id: number,
  payload: CancelAppointmentPayload
): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) {
    const appointment = MOCK_APPOINTMENTS.find((a) => a.id === id)
    if (appointment) appointment.status = 'CANCELLED'
    return
  }
  await api.patch(`/appointments/${id}/cancel`, payload)
}

export const rescheduleAppointment = async (
  id: number,
  payload: RescheduleAppointmentPayload
): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) {
    const appointment = MOCK_APPOINTMENTS.find((a) => a.id === id)
    if (appointment) {
      appointment.date = payload.date
      appointment.time = payload.time
      appointment.status = 'RESCHEDULED'
    }
    return
  }
  await api.patch(`/appointments/${id}/reschedule`, payload)
}
