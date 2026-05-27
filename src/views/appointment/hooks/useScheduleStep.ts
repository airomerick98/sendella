import { addDays, format } from 'date-fns'
import { useBookingStore } from '@/core/store/bookingStore'
import { useGetServiceSpecialists } from '@/core/hooks/useServices'
import { useAvailableDates, useAvailableSlots } from '@/core/hooks/useAppointments'
import { useBookingFlow } from './useBookingFlow'
import type { ServiceSpecialist } from '@/core/types/service'

const today = () => new Date()
const maxDate = () => addDays(today(), 15)

export const useScheduleStep = () => {
  const { goNext, goBack } = useBookingFlow()
  const {
    selectedService,
    selectedSpecialist,
    selectedDate,
    selectedSlot,
    selectSpecialist,
    selectDate,
    selectSlot,
  } = useBookingStore()

  const from = format(today(), 'yyyy-MM-dd')
  const to = format(maxDate(), 'yyyy-MM-dd')

  const { data: specialists = [], isLoading: isLoadingSpecialists } =
    useGetServiceSpecialists(selectedService?.id ?? null)

  const specialistId = selectedSpecialist?.id ?? null

  const { data: availableDates = [], isLoading: isLoadingDates } =
    useAvailableDates(selectedService?.id ?? null, specialistId, from, to)

  const { data: availableSlots = [], isLoading: isLoadingSlots } =
    useAvailableSlots(
      selectedService?.id ?? null,
      specialistId,
      selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null
    )

  const isDayDisabled = (date: Date) => {
    if (date < today() || date > maxDate()) return true
    return !availableDates.includes(format(date, 'yyyy-MM-dd'))
  }

  const handleSpecialistChange = (specialistId: string) => {
    if (specialistId === 'ANY') {
      selectSpecialist(null)
      return
    }
    const found = specialists.find((s) => String(s.id) === specialistId)
    selectSpecialist(found ?? null)
  }

  const specialistOptions = [
    { value: 'ANY', label: 'Cualquiera / Predeterminado' },
    ...specialists.map((s: ServiceSpecialist) => ({
      value: String(s.id),
      label: `${s.firstName} ${s.lastName}`,
    })),
  ]

  const canProceed = !!selectedDate && !!selectedSlot

  return {
    selectedService,
    selectedSpecialist,
    selectedDate,
    selectedSlot,
    specialistOptions,
    availableSlots,
    isDayDisabled,
    isLoadingSpecialists,
    isLoadingDates,
    isLoadingSlots,
    canProceed,
    handleSpecialistChange,
    selectDate,
    selectSlot,
    goNext,
    goBack,
    today: today(),
    maxDate: maxDate(),
  }
}
