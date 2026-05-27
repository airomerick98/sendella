import { useState } from 'react'
import { format } from 'date-fns'
import { useGetAppointments, useRegisterAttendance } from '@/core/hooks/useAgenda'
import { toast } from '@/core/utils/toast'
import type { AgendaStatus, Appointment } from '@/core/types/appointment'

export type ViewMode = 'table' | 'calendar'

export const useAgendaPage = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('table')
  const [selectedDate, setSelectedDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'))
  const [statusFilter, setStatusFilter] = useState<AgendaStatus | 'ALL'>('ALL')
  const [appointmentToCancel, setAppointmentToCancel] = useState<Appointment | null>(null)
  const [appointmentToReschedule, setAppointmentToReschedule] = useState<Appointment | null>(null)

  const { data: appointments = [], isLoading } = useGetAppointments()
  const { mutate: registerAttendance } = useRegisterAttendance()

  const filtered = appointments.filter((a) => {
    const matchDate = viewMode === 'table' ? true : a.date === selectedDate
    const matchStatus = statusFilter === 'ALL' || a.status === statusFilter
    return matchDate && matchStatus
  })

  const handleRegisterAttendance = (id: number) => {
    registerAttendance(id, {
      onSuccess: () => toast.success('Asistencia registrada. Cita en espera.'),
      onError: () => toast.error('No se pudo registrar la asistencia.'),
    })
  }

  return {
    viewMode,
    setViewMode,
    selectedDate,
    setSelectedDate,
    statusFilter,
    setStatusFilter,
    appointments,
    filtered,
    isLoading,
    appointmentToCancel,
    setAppointmentToCancel,
    appointmentToReschedule,
    setAppointmentToReschedule,
    handleRegisterAttendance,
  }
}
