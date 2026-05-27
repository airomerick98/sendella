import { useBookingFlow } from '../hooks/useBookingFlow'
import { ServiceStep } from './steps/ServiceStep'
import { ScheduleStep } from './steps/ScheduleStep'
import { GuestStep } from './steps/GuestStep'
import { SummaryStep } from './steps/SummaryStep'

const STEPS = ['service', 'schedule', 'guest', 'summary'] as const
const STEP_NUMBERS: Record<string, number> = {
  service: 1,
  schedule: 2,
  guest: 3,
  summary: 4,
}

export const AppointmentForm = () => {
  const { step, stepLabel, isAuthenticated } = useBookingFlow()

  const totalSteps = isAuthenticated ? 3 : 4
  const currentStep = isAuthenticated && step === 'summary' ? 3 : STEP_NUMBERS[step]

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-gray-400">
          Paso {currentStep} de {totalSteps}
        </p>
        <h2 className="mt-1 text-2xl font-bold">{stepLabel}</h2>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full rounded-full bg-gray-100">
        <div
          className="h-1 rounded-full bg-black transition-all"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step content */}
      {step === 'service' && <ServiceStep />}
      {step === 'schedule' && <ScheduleStep />}
      {step === 'guest' && <GuestStep />}
      {step === 'summary' && <SummaryStep />}
    </div>
  )
}
