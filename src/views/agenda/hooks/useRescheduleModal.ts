import { addDays, format } from 'date-fns'
import { useRescheduleAppointment } from '@/core/hooks/useAgenda'
import { useAvailableDates, useAvailableSlots } from '@/core/hooks/useAppointments'
import { useGetServiceSpecialists } from '@/core/hooks/useServices'
import { toast } from '@/core/utils/toast'
import { useState } from 'react'
import type { Appointment } from '@/core/types/appointment'

const today = () => new Date()
const maxDate = () => addDays(today(), 15)

export const useRescheduleModal = (
  appointment: Appointment | null,
  onClose: () => void
) => {
  const { mutate: reschedule, isPending } = useRescheduleAppointment()

  const [selectedSpecialistId, setSelectedSpecialistId] = useState<number | null>(
    appointment?.specialist.id ?? null
  )
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const { data: specialists = [] } = useGetServiceSpecialists(
    appointment?.service.id ?? null
  )

  const from = format(today(), 'yyyy-MM-dd')
  const to = format(maxDate(), 'yyyy-MM-dd')

  const { data: availableDates = [] } = useAvailableDates(
    appointment?.service.id ?? null,
    selectedSpecialistId,
    from,
    to
  )

  const { data: availableSlots = [], isLoading: isLoadingSlots } = useAvailableSlots(
    appointment?.service.id ?? null,
    selectedSpecialistId,
    selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null
  )

  const specialistOptions = [
    { value: 'ANY', label: 'Cualquiera / Predeterminado' },
    ...specialists.map((s) => ({
      value: String(s.id),
      label: `${s.firstName} ${s.lastName}`,
    })),
  ]

  const isDayDisabled = (date: Date) => {
    if (date < today() || date > maxDate()) return true
    return !availableDates.includes(format(date, 'yyyy-MM-dd'))
  }

  const canConfirm = !!selectedDate && !!selectedTime

  const handleConfirm = () => {
    if (!appointment || !selectedDate || !selectedTime) return

    reschedule(
      {
        id: appointment.id,
        payload: {
          date: format(selectedDate, 'yyyy-MM-dd'),
          time: selectedTime,
          specialistId: selectedSpecialistId ?? appointment.specialist.id,
        },
      },
      {
        onSuccess: () => {
          toast.success('Cita reagendada correctamente.')
          onClose()
        },
        onError: () => toast.error('No se pudo reagendar la cita.'),
      }
    )
  }

  const handleClose = () => {
    setSelectedDate(null)
    setSelectedTime(null)
    onClose()
  }

  return {
    specialistOptions,
    selectedSpecialistId,
    setSelectedSpecialistId,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    availableSlots,
    isLoadingSlots,
    isDayDisabled,
    canConfirm,
    isPending,
    handleConfirm,
    handleClose,
    today: today(),
    maxDate: maxDate(),
  }
}
