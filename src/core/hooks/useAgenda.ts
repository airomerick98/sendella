import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  cancelAppointment,
  getAppointments,
  registerAttendance,
  rescheduleAppointment,
} from '@/core/api/agenda'
import type { CancelAppointmentPayload, RescheduleAppointmentPayload } from '@/core/types/appointment'

const AGENDA_KEY = ['agenda']

export const useGetAppointments = (date?: string) =>
  useQuery({
    queryKey: [...AGENDA_KEY, date],
    queryFn: () => getAppointments(date),
  })

export const useRegisterAttendance = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => registerAttendance(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: AGENDA_KEY }),
  })
}

export const useCancelAppointment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CancelAppointmentPayload }) =>
      cancelAppointment(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: AGENDA_KEY }),
  })
}

export const useRescheduleAppointment = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: RescheduleAppointmentPayload }) =>
      rescheduleAppointment(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: AGENDA_KEY }),
  })
}
