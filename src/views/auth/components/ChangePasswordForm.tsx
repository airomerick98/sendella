import { Button } from '@/shared/ui/button'
import { PassworTextField } from '@/shared/ui/input'
import { useChangePasswordForm } from '../hooks/useChangePasswordForm'
import { PASSWORD_RULES, MESSAGES } from '@/core/constants/validations'

export const ChangePasswordForm = () => {
  const { form, onSubmit, isPending, isSuccess, serverError, newPassword } = useChangePasswordForm()
  const { register, formState: { errors } } = form

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Cambiar contraseña</h1>
        <p className="mt-1 text-sm text-gray-500">
          Actualiza tu clave de acceso.
        </p>
      </div>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {serverError}
        </div>
      )}

      {isSuccess && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          Contraseña actualizada correctamente.
        </div>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <PassworTextField
          label="Contraseña actual"
          placeholder="********"
          error={errors.currentPassword?.message}
          {...register('currentPassword', {
            required: MESSAGES.required.passwordCurrent,
          })}
        />

        <PassworTextField
          label="Nueva contraseña"
          placeholder="********"
          error={errors.newPassword?.message}
          {...register('newPassword', PASSWORD_RULES)}
        />

        <PassworTextField
          label="Confirmar contraseña"
          placeholder="********"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: MESSAGES.required.passwordConfirm,
            validate: (value) =>
              value === newPassword || 'Las contraseñas no coinciden',
          })}
        />

        <div className="flex flex-col gap-3">
          <Button type="submit" loading={isPending} fullWidth>
            Guardar cambios
          </Button>
        </div>
      </form>
    </div>
  )
}
