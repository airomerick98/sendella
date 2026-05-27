import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useChangePassword } from '@/core/hooks/useChangePassword'
import { toast } from '@/core/utils/toast'
import { ApiError } from '@/core/api/errors'
import { PASSWORD_RULES, MESSAGES } from '@/core/constants/validations'

export { PASSWORD_RULES }

export interface ChangePasswordFormValues {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export const useChangePasswordForm = () => {
  const { mutate, isPending, isSuccess } = useChangePassword()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<ChangePasswordFormValues>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  const newPassword = form.watch('newPassword')

  const onSubmit = form.handleSubmit((data) => {
    setServerError(null)

    mutate(
      { currentPassword: data.currentPassword, newPassword: data.newPassword },
      {
        onSuccess: () => {
          toast.success('Contraseña actualizada correctamente.')
          navigate('/')
        },
        onError: (error) => {
          setServerError(
            error instanceof ApiError ? error.message : 'Ocurrió un error inesperado.'
          )
        },
      }
    )
  })

  return {
    form,
    onSubmit,
    isPending,
    isSuccess,
    serverError,
    newPassword,
  }
}
