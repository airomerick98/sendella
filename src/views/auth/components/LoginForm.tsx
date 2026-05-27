import { EmailTextField, PassworTextField } from '../../../shared/ui/input'
import { Button } from '../../../shared/ui/button'
import { useLoginForm } from '../hooks/useLoginForm'
import { MESSAGES } from '@/core/constants/validations'

export const LoginForm = () => {
  const {
    form,
    onSubmit,
    isPending,
    isBlocked,
    loginError,
    goToForgotPassword,
  } = useLoginForm()

  const { register, formState: { errors } } = form

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {/* Error / Blocked message */}
      {loginError && (
        <div className={`rounded-lg border p-4 text-sm ${
          isBlocked
            ? 'border-red-200 bg-red-50 text-red-700'
            : 'border-yellow-200 bg-yellow-50 text-yellow-700'
        }`}>
          {loginError}
        </div>
      )}

      {/* Fields */}
      <div className="flex flex-col gap-4">
        <EmailTextField
          label="Correo"
          placeholder="correo@gmail.com"
          error={errors.email?.message}
          disabled={isBlocked}
          {...register('email', {
            required: MESSAGES.required.email,
          })}
        />

        <PassworTextField
          label="Contraseña"
          placeholder="********"
          error={errors.password?.message}
          disabled={isBlocked}
          {...register('password', {
            required: MESSAGES.required.password,
          })}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <Button
          type="submit"
          loading={isPending}
          disabled={isBlocked}
          fullWidth
        >
          Ingresar
        </Button>

        <button
          type="button"
          className="text-sm text-gray-500 hover:text-black transition"
          onClick={goToForgotPassword}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>
    </form>
  )
}
