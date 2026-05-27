import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import { useBookingStore } from '@/core/store/bookingStore'
import { useCreateAppointment } from '@/core/hooks/useAppointments'
import { useBookingFlow } from '../../hooks/useBookingFlow'
import { toast } from '@/core/utils/toast'
import { ApiError } from '@/core/api/errors'
import { useState } from 'react'

export const SummaryStep = () => {
  const {
    selectedService,
    selectedSpecialist,
    selectedDate,
    selectedSlot,
    guestInfo,
    isGuestVerified,
    reset,
  } = useBookingStore()
  const { goBack, isAuthenticated } = useBookingFlow()
  const { mutate: createAppointment, isPending } = useCreateAppointment()
  const navigate = useNavigate()

  const [serverError, setServerError] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState(false)

  const handleConfirm = () => {
    if (!selectedService || !selectedDate || !selectedSlot) return
    setServerError(null)

    createAppointment(
      {
        serviceId: selectedService.id,
        specialistId: selectedSpecialist?.id ?? null,
        date: format(selectedDate, 'yyyy-MM-dd'),
        time: selectedSlot.time,
        guestInfo: !isAuthenticated && guestInfo ? guestInfo : undefined,
        guestCode: !isAuthenticated && isGuestVerified ? undefined : undefined,
      },
      {
        onSuccess: () => {
          reset()
          if (isAuthenticated) {
            toast.success('Cita registrada correctamente.')
            navigate('/agenda')
          } else {
            setConfirmed(true)
          }
        },
        onError: (error) => {
          setServerError(
            error instanceof ApiError ? error.message : 'No se pudo confirmar la reserva.'
          )
        },
      }
    )
  }

  if (confirmed) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <span className="text-3xl">✓</span>
        </div>
        <h2 className="text-xl font-bold">¡Reserva confirmada!</h2>
        <p className="text-sm text-gray-500">
          Recibirás un correo/SMS con los detalles de tu cita.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5 space-y-3">
        <Row label="Servicio" value={selectedService?.name ?? '-'} />
        <Row
          label="Precio"
          value={selectedService ? `S/ ${selectedService.price.toFixed(2)}` : '-'}
        />
        <Row
          label="Duración"
          value={selectedService ? `${selectedService.duration} min` : '-'}
        />
        <Row
          label="Especialista"
          value={
            selectedSpecialist
              ? `${selectedSpecialist.firstName} ${selectedSpecialist.lastName}`
              : 'Cualquiera / Predeterminado'
          }
        />
        <Row
          label="Fecha"
          value={
            selectedDate
              ? format(selectedDate, "EEEE d 'de' MMMM yyyy", { locale: es })
              : '-'
          }
        />
        <Row label="Hora" value={selectedSlot?.time ?? '-'} />

        {guestInfo && (
          <>
            <hr className="border-gray-200" />
            <Row label="Nombre" value={`${guestInfo.firstName} ${guestInfo.lastName}`} />
            <Row label="Correo" value={guestInfo.email} />
            <Row label="Celular" value={guestInfo.phone} />
          </>
        )}
      </div>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <p className="text-xs text-gray-400 text-center">
        La cita quedará en estado PENDIENTE hasta su confirmación.
      </p>

      <div className="flex justify-between pt-2">
        <Button variant="outline" onClick={goBack}>Volver</Button>
        <Button loading={isPending} onClick={handleConfirm}>
          Confirmar reserva
        </Button>
      </div>
    </div>
  )
}

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium text-gray-900 capitalize">{value}</span>
  </div>
)
