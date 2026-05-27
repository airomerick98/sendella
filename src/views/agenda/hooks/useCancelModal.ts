import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { differenceInHours, parseISO } from 'date-fns'
import { useCancelAppointment } from '@/core/hooks/useAgenda'
import { toast } from '@/core/utils/toast'
import type { Appointment, CancelReason } from '@/core/types/appointment'

interface CancelFormValues {
  reason: CancelReason | ''
  detail: string
}

export const useCancelModal = (
  appointment: Appointment | null,
  onClose: () => void
) => {
  const { mutate: cancel, isPending } = useCancelAppointment()
  const [confirmed, setConfirmed] = useState(false)

  const form = useForm<CancelFormValues>({
    defaultValues: { reason: '', detail: '' },
  })

  const selectedReason = form.watch('reason')

  const willPenalize = (() => {
    if (!appointment) return false
    const dt = parseISO(`${appointment.date}T${appointment.time}`)
    return differenceInHours(dt, new Date()) < 2
  })()

  const onSubmit = form.handleSubmit((data) => {
    if (!appointment || !data.reason) return

    if (willPenalize && !confirmed) {
      setConfirmed(true)
      return
    }

    cancel(
      {
        id: appointment.id,
        payload: {
          reason: data.reason as CancelReason,
          detail: data.reason === 'OTHER' ? data.detail : undefined,
        },
      },
      {
        onSuccess: () => {
          toast.success('Cita anulada correctamente.')
          form.reset()
          setConfirmed(false)
          onClose()
        },
        onError: () => toast.error('No se pudo anular la cita.'),
      }
    )
  })

  const handleClose = () => {
    form.reset()
    setConfirmed(false)
    onClose()
  }

  return {
    form,
    selectedReason,
    willPenalize,
    confirmed,
    isPending,
    onSubmit,
    handleClose,
  }
}
