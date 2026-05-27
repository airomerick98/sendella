import { api } from '@/core/api/api'
import type { CreateAppointmentPayload, TimeSlot } from '@/core/types/appointment'
// TODO: quitar mocks cuando el servicio esté disponible
import { getMockAvailableDates, getMockAvailableSlots, MOCK_SERVICES, MOCK_SPECIALISTS_BY_SERVICE } from '@/shared/mocks/services'
import { MOCK_APPOINTMENTS } from '@/shared/mocks/appointments'

export const getAvailableDates = async (
  serviceId: number,
  specialistId: number | null,
  from: string,
  to: string
): Promise<string[]> => {
  if (import.meta.env.DEV) return getMockAvailableDates(from, to)

  const params = new URLSearchParams({ serviceId: String(serviceId), from, to })
  if (specialistId) params.set('specialistId', String(specialistId))
  const response = await api.get<string[]>(`/appointments/available-dates?${params}`)
  return response.data
}

export const getAvailableSlots = async (
  serviceId: number,
  specialistId: number | null,
  date: string
): Promise<TimeSlot[]> => {
  if (import.meta.env.DEV) return getMockAvailableSlots(date)

  const params = new URLSearchParams({ serviceId: String(serviceId), date })
  if (specialistId) params.set('specialistId', String(specialistId))
  const response = await api.get<TimeSlot[]>(`/appointments/available-slots?${params}`)
  return response.data
}

export const createAppointment = async (
  payload: CreateAppointmentPayload
): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) {
    const service = MOCK_SERVICES.find((s) => s.id === payload.serviceId)
    const specialists = MOCK_SPECIALISTS_BY_SERVICE[payload.serviceId] ?? []
    const specialist = payload.specialistId
      ? specialists.find((s) => s.id === payload.specialistId) ?? specialists[0]
      : specialists[0]

    MOCK_APPOINTMENTS.push({
      id: Date.now(),
      date: payload.date,
      time: payload.time,
      client: {
        id: Date.now(),
        firstName: payload.guestInfo?.firstName ?? 'Cliente',
        lastName: payload.guestInfo?.lastName ?? 'Registrado',
        email: payload.guestInfo?.email ?? '',
        phone: payload.guestInfo?.phone ?? '',
      },
      service: { id: payload.serviceId, name: service?.name ?? 'Servicio', duration: service?.duration ?? 0 },
      specialist: { id: specialist?.id ?? 0, firstName: specialist?.firstName ?? 'Especialista', lastName: specialist?.lastName ?? '' },
      status: 'PENDING',
    })
    return
  }

  await api.post('/appointments', payload)
}

export const sendGuestCode = async (email: string): Promise<void> => {
  if (import.meta.env.DEV) return

  await api.post('/appointments/guest/send-code', { email })
}

export const verifyGuestCode = async (
  email: string,
  code: string
): Promise<void> => {
  if (import.meta.env.DEV) return

  await api.post('/appointments/guest/verify-code', { email, code })
}
