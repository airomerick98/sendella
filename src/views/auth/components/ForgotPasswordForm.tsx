import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { useForgotPasswordForm } from '../hooks/useForgotPasswordForm'
import { EMAIL_RULES } from '@/core/constants/validations'

export const ForgotPasswordForm = () => {
  const { form, onSubmit, isPending, isSuccess, serverError, goToLogin } = useForgotPasswordForm()
  const { register, formState: { errors } } = form

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Recuperar contraseña</h1>
        <p className="mt-1 text-sm text-gray-500">
          Ingresa tu correo para enviarte un enlace o código temporal de recuperación.
        </p>
      </div>

      {isSuccess ? (
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            Se envió un enlace de recuperación a tu correo.
          </div>

          <button
            type="button"
            onClick={goToLogin}
            className="text-sm text-gray-500 hover:text-black transition"
          >
            Volver al inicio de sesión
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          {serverError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {serverError}
            </div>
          )}

          <Input
            label="Correo electrónico"
            type="email"
            placeholder="correo@gmail.com"
            error={errors.email?.message}
            {...register('email', EMAIL_RULES)}
          />

          <div className="flex flex-col gap-3">
            <Button type="submit" loading={isPending} fullWidth>
              Enviar recuperación
            </Button>

            <button
              type="button"
              onClick={goToLogin}
              className="text-sm text-gray-500 hover:text-black transition"
            >
              Volver al inicio de sesión
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
