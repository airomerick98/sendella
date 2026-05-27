import { useBookingStore } from '@/core/store/bookingStore'
import { useAuthStore } from '@/core/store/authStore'

export const useBookingFlow = () => {
  const { step, setStep, reset } = useBookingStore()
  const token = useAuthStore((s) => s.token)
  const isAuthenticated = !!token

  const goNext = () => {
    if (step === 'service') setStep('schedule')
    if (step === 'schedule') setStep(isAuthenticated ? 'summary' : 'guest')
    if (step === 'guest') setStep('summary')
  }

  const goBack = () => {
    if (step === 'schedule') setStep('service')
    if (step === 'guest') setStep('schedule')
    if (step === 'summary') setStep(isAuthenticated ? 'schedule' : 'guest')
  }

  const STEP_LABELS: Record<string, string> = {
    service: 'Selecciona un servicio',
    schedule: 'Elige fecha y horario',
    guest: 'Tus datos',
    summary: 'Confirmar reserva',
  }

  return {
    step,
    stepLabel: STEP_LABELS[step],
    isAuthenticated,
    goNext,
    goBack,
    reset,
  }
}
