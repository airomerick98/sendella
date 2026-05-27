import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '@/core/hooks/useLogin'
import { ApiError } from '@/core/api/errors'

export interface LoginFormValues {
  email: string
  password: string
}

const MAX_ATTEMPTS = 3

export const useLoginForm = () => {
  const { mutate, isPending } = useLogin()
  const navigate = useNavigate()

  const [failedAttempts, setFailedAttempts] = useState(0)
  const [loginError, setLoginError] = useState<string | null>(null)

  const isBlocked = failedAttempts >= MAX_ATTEMPTS

  const form = useForm<LoginFormValues>({
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = form.handleSubmit((data) => {
    setLoginError(null)

    mutate(data, {
      onError: (error) => {
        // 403 = cuenta bloqueada por el backend
        if (error instanceof ApiError && error.status === 403) {
          setFailedAttempts(MAX_ATTEMPTS)
          setLoginError(error.message)
          return
        }

        const next = failedAttempts + 1
        setFailedAttempts(next)

        const base = error instanceof ApiError ? error.message : 'Ocurrió un error inesperado.'

        if (next >= MAX_ATTEMPTS) {
          setLoginError(
            'Tu cuenta ha sido bloqueada por exceder el número de intentos. ' +
            'Comunícate con el Administrador para restablecer tu acceso.'
          )
        } else {
          setLoginError(`${base} Intentos restantes: ${MAX_ATTEMPTS - next}.`)
        }
      },
    })
  })

  return {
    form,
    onSubmit,
    isPending,
    isBlocked,
    loginError,
    goToForgotPassword: () => navigate('/forgot-password'),
  }
}
