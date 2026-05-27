import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useForgotPassword } from '@/core/hooks/useForgotPassword'
import { ApiError } from '@/core/api/errors'

export interface ForgotPasswordFormValues {
  email: string
}

export const useForgotPasswordForm = () => {
  const { mutate, isPending, isSuccess } = useForgotPassword()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<ForgotPasswordFormValues>({
    defaultValues: { email: '' },
  })

  const onSubmit = form.handleSubmit((data) => {
    setServerError(null)

    mutate(data.email, {
      onSuccess: () => navigate('/change-password'),
      onError: (error) => {
        setServerError(
          error instanceof ApiError ? error.message : 'Ocurrió un error inesperado.'
        )
      },
    })
  })

  return {
    form,
    onSubmit,
    isPending,
    isSuccess,
    serverError,
    goToLogin: () => navigate('/'),
  }
}
