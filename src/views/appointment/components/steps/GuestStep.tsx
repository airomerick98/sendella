import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { useGuestStep } from '../../hooks/useGuestStep'
import { EMAIL_RULES, MESSAGES } from '@/core/constants/validations'

export const GuestStep = () => {
  const {
    form,
    codeSent,
    serverError,
    isSendingCode,
    isVerifyingCode,
    handleSendCode,
    handleVerifyCode,
    goBack,
  } = useGuestStep()

  const { register, formState: { errors } } = form

  return (
    <div className="flex flex-col gap-5">
      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Nombres"
          placeholder="Ingresa tus nombres"
          error={errors.firstName?.message}
          disabled={codeSent}
          {...register('firstName', { required: MESSAGES.required.firstName })}
        />

        <Input
          label="Apellidos"
          placeholder="Ingresa tus apellidos"
          error={errors.lastName?.message}
          disabled={codeSent}
          {...register('lastName', { required: MESSAGES.required.lastName })}
        />

        <div className="sm:col-span-2">
          <Input
            label="Correo electrónico"
            type="email"
            placeholder="correo@gmail.com"
            error={errors.email?.message}
            disabled={codeSent}
            {...register('email', EMAIL_RULES)}
          />
        </div>

        <div className="sm:col-span-2">
          <Input
            label="Número de celular"
            placeholder="999999999"
            error={errors.phone?.message}
            disabled={codeSent}
            {...register('phone', {
              required: MESSAGES.required.phone,
              pattern: { value: /^[0-9]{9}$/, message: MESSAGES.invalid.phone },
            })}
          />
        </div>
      </div>

      {/* Verificación de código */}
      {codeSent && (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-600">
            Se envió un código de verificación a tu correo. Ingrésalo para continuar.
          </p>

          <Input
            label="Código de verificación"
            placeholder="Ej: 123456"
            error={errors.code?.message}
            {...register('code', { required: MESSAGES.required.code })}
          />

          <Button
            type="button"
            loading={isVerifyingCode}
            onClick={handleVerifyCode}
            fullWidth
          >
            Verificar código
          </Button>
        </div>
      )}

      <div className="flex justify-between pt-2">
        <Button variant="outline" onClick={goBack}>Volver</Button>

        {!codeSent && (
          <Button loading={isSendingCode} onClick={handleSendCode}>
            Enviar código
          </Button>
        )}
      </div>
    </div>
  )
}
