import { DayPicker } from 'react-day-picker'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import 'react-day-picker/dist/style.css'
import { Modal } from '@/shared/ui/modal/Modal'
import { Button } from '@/shared/ui/button'
import { Select } from '@/shared/ui/select'
import { useRescheduleModal } from '../hooks/useRescheduleModal'
import type { Appointment } from '@/core/types/appointment'

interface Props {
  appointment: Appointment | null
  onClose: () => void
}

export const RescheduleModal = ({ appointment, onClose }: Props) => {
  const {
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
    today,
    maxDate,
  } = useRescheduleModal(appointment, onClose)

  return (
    <Modal
      isOpen={!!appointment}
      onClose={handleClose}
      title="Reagendar cita"
      maxWidth="max-w-lg"
    >
      <div className="flex flex-col gap-5">
        {/* Resumen de la cita actual */}
        {appointment && (
          <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600">
            Cita actual:{' '}
            <span className="font-medium text-gray-900">
              {appointment.service.name}
            </span>
            <span className="ml-2 text-gray-400">
              {appointment.date} · {appointment.time}
            </span>
          </div>
        )}

        {/* Especialista */}
        <Select
          label="Especialista"
          options={specialistOptions}
          value={selectedSpecialistId ? String(selectedSpecialistId) : 'ANY'}
          onChange={(e) =>
            setSelectedSpecialistId(
              e.target.value === 'ANY' ? null : Number(e.target.value)
            )
          }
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
              onSelect={(date) => {
                setSelectedDate(date ?? null)
                setSelectedTime(null)
              }}
              disabled={isDayDisabled}
              fromDate={today}
              toDate={maxDate}
              locale={es}
            />
          </div>
        </div>

        {/* Horarios */}
        {selectedDate && (
          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">
              Horarios — {format(selectedDate, "d 'de' MMMM", { locale: es })}
            </p>

            {isLoadingSlots ? (
              <p className="text-sm text-gray-400">Cargando horarios...</p>
            ) : availableSlots.length === 0 ? (
              <p className="text-sm text-gray-400">
                No hay horarios disponibles para este día.
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {availableSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`rounded-lg border py-2 text-sm font-medium transition
                      ${!slot.available ? 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300' : ''}
                      ${slot.available && selectedTime !== slot.time ? 'border-gray-200 bg-white hover:border-black' : ''}
                      ${selectedTime === slot.time ? 'border-black bg-black text-white' : ''}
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
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={handleClose}>
            Cancelar
          </Button>
          <Button disabled={!canConfirm} loading={isPending} onClick={handleConfirm}>
            Confirmar reagenda
          </Button>
        </div>
      </div>
    </Modal>
  )
}
