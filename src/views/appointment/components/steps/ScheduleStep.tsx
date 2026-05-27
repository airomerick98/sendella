import { DayPicker } from 'react-day-picker'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import 'react-day-picker/dist/style.css'
import { Select } from '@/shared/ui/select'
import { Button } from '@/shared/ui/button'
import { useScheduleStep } from '../../hooks/useScheduleStep'
import type { TimeSlot } from '@/core/types/appointment'

export const ScheduleStep = () => {
  const {
    selectedService,
    selectedSpecialist,
    selectedDate,
    selectedSlot,
    specialistOptions,
    availableSlots,
    isDayDisabled,
    isLoadingSlots,
    canProceed,
    handleSpecialistChange,
    selectDate,
    selectSlot,
    goNext,
    goBack,
    today,
    maxDate,
  } = useScheduleStep()

  return (
    <div className="flex flex-col gap-6">
      {/* Servicio seleccionado */}
      {selectedService && (
        <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600">
          Servicio: <span className="font-medium text-gray-900">{selectedService.name}</span>
          <span className="ml-3 text-gray-400">{selectedService.duration} min · S/ {selectedService.price.toFixed(2)}</span>
        </div>
      )}

      {/* Especialista */}
      <Select
        label="Especialista"
        options={specialistOptions}
        value={selectedSpecialist ? String(selectedSpecialist.id) : 'ANY'}
        onChange={(e) => handleSpecialistChange(e.target.value)}
      />

      {/* Calendario */}
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700">
          Selecciona una fecha
        </p>
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
          <DayPicker
            mode="single"
            selected={selectedDate ?? undefined}
            onSelect={(date) => selectDate(date ?? null)}
            disabled={isDayDisabled}
            fromDate={today}
            toDate={maxDate}
            locale={es}
          />
        </div>
      </div>

      {/* Horarios disponibles */}
      {selectedDate && (
        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">
            Horarios disponibles — {format(selectedDate, "d 'de' MMMM", { locale: es })}
          </p>

          {isLoadingSlots ? (
            <p className="text-sm text-gray-400">Cargando horarios...</p>
          ) : availableSlots.length === 0 ? (
            <p className="text-sm text-gray-400">No hay horarios disponibles para este día.</p>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {availableSlots.map((slot: TimeSlot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => selectSlot(slot)}
                  className={`rounded-lg border py-2 text-sm font-medium transition
                    ${!slot.available ? 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300' : ''}
                    ${slot.available && selectedSlot?.time !== slot.time ? 'border-gray-200 bg-white hover:border-black' : ''}
                    ${selectedSlot?.time === slot.time ? 'border-black bg-black text-white' : ''}
                  `}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Acciones */}
      <div className="flex justify-between pt-2">
        <Button variant="outline" onClick={goBack}>Volver</Button>
        <Button disabled={!canProceed} onClick={goNext}>Continuar</Button>
      </div>
    </div>
  )
}
