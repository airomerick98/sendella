import { Modal } from '@/shared/ui/modal/Modal'
import { Button } from '@/shared/ui/button'
import { Select } from '@/shared/ui/select'
import { Textarea } from '@/shared/ui/textarea'
import { useCancelModal } from '../hooks/useCancelModal'
import { CANCEL_REASON_OPTIONS } from '@/core/constants/agenda'
import { MESSAGES } from '@/core/constants/validations'
import type { Appointment } from '@/core/types/appointment'

interface Props {
  appointment: Appointment | null
  onClose: () => void
}

export const CancelModal = ({ appointment, onClose }: Props) => {
  const {
    form,
    selectedReason,
    willPenalize,
    confirmed,
    isPending,
    onSubmit,
    handleClose,
  } = useCancelModal(appointment, onClose)

  const { register, formState: { errors } } = form

  return (
    <Modal
      isOpen={!!appointment}
      onClose={handleClose}
      title="Anular cita"
    >
      <div className="flex flex-col gap-4">
        {/* Penalty warning */}
        {willPenalize && (
          <div className="rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-700">
            <strong>Advertencia:</strong> Esta cita comienza en menos de 2 horas.
            Anularla sumará una falta al cliente.
          </div>
        )}

        {/* Confirmation step */}
        {confirmed ? (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-600">
              ¿Confirmas que deseas anular la cita? El cliente recibirá una notificación
              y se le registrará una falta.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => handleClose()}>Cancelar</Button>
              <Button variant="danger" loading={isPending} onClick={onSubmit}>
                Sí, anular
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <Select
              label="Motivo"
              options={CANCEL_REASON_OPTIONS}
              error={errors.reason?.message}
              {...register('reason', { required: MESSAGES.required.reason })}
            />

            {selectedReason === 'OTHER' && (
              <Textarea
                label="Detalle"
                placeholder="Describe el motivo..."
                error={errors.detail?.message}
                {...register('detail', { required: MESSAGES.required.detail })}
              />
            )}

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancelar
              </Button>
              <Button type="submit" variant="danger" loading={isPending}>
                {willPenalize ? 'Continuar' : 'Anular cita'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  )
}
