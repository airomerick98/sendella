import { useMutation, useQuery } from '@tanstack/react-query'
import {
  createAppointment,
  getAvailableDates,
  getAvailableSlots,
  sendGuestCode,
  verifyGuestCode,
} from '@/core/api/appointments'
import type { CreateAppointmentPayload } from '@/core/types/appointment'

export const useAvailableDates = (
  serviceId: number | null,
  specialistId: number | null,
  from: string,
  to: string
) =>
  useQuery({
    queryKey: ['available-dates', serviceId, specialistId, from, to],
    queryFn: () => getAvailableDates(serviceId!, specialistId, from, to),
    enabled: !!serviceId,
  })

export const useAvailableSlots = (
  serviceId: number | null,
  specialistId: number | null,
  date: string | null
) =>
  useQuery({
    queryKey: ['available-slots', serviceId, specialistId, date],
    queryFn: () => getAvailableSlots(serviceId!, specialistId, date!),
    enabled: !!serviceId && !!date,
  })

export const useCreateAppointment = () =>
  useMutation({
    mutationFn: (payload: CreateAppointmentPayload) => createAppointment(payload),
  })

export const useSendGuestCode = () =>
  useMutation({
    mutationFn: (email: string) => sendGuestCode(email),
  })

export const useVerifyGuestCode = () =>
  useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) =>
      verifyGuestCode(email, code),
  })
