import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useCreateUser, useGetUser, useUpdateUser } from '@/core/hooks/useUsers'
import { useGetActiveServices } from '@/core/hooks/useServices'
import { ApiError } from '@/core/api/errors'
import { PASSWORD_RULES } from '@/core/constants/validations'
import type { UserRole } from '@/core/types/user'

export { PASSWORD_RULES }

export interface UserFormValues {
  firstName: string
  lastName: string
  email: string
  documentType: string
  documentNumber: string
  phone: string
  role: UserRole | ''
  password: string
  specialties: string[]
}

export const useUserForm = (userId?: number) => {
  const navigate = useNavigate()
  const isEditing = !!userId

  const { data: user, isLoading: isLoadingUser } = useGetUser(userId ?? 0)
  const { mutate: create, isPending: isCreating } = useCreateUser()
  const { mutate: update, isPending: isUpdating } = useUpdateUser()

  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<UserFormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      documentType: '',
      documentNumber: '',
      phone: '',
      role: '',
      password: '',
      specialties: [],
    },
  })

  const selectedRole = form.watch('role')
  const isSpecialist = selectedRole === 'SPECIALIST'

  const { data: activeServices = [] } = useGetActiveServices()

  // Pre-fill form when editing
  useEffect(() => {
    if (user) {
      form.reset({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        documentType: user.documentType ?? '',
        documentNumber: user.documentNumber ?? '',
        phone: user.phone ?? '',
        role: user.role,
        password: '',
        specialties: user.specialties ?? [],
      })
    }
  }, [user, form])

  const onSubmit = form.handleSubmit((data) => {
    setServerError(null)

    const handleError = (error: Error) => {
      setServerError(
        error instanceof ApiError ? error.message : 'Ocurrió un error inesperado.'
      )
    }

    if (isEditing && userId) {
      update(
        {
          id: userId,
          payload: {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            documentType: data.documentType || undefined,
            documentNumber: data.documentNumber || undefined,
            phone: data.phone || undefined,
            role: data.role as UserRole,
            specialties: isSpecialist ? data.specialties : undefined,
          },
        },
        {
          onSuccess: () => navigate('/users'),
          onError: handleError,
        }
      )
    } else {
      create(
        {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          documentType: data.documentType || undefined,
          documentNumber: data.documentNumber || undefined,
          phone: data.phone || undefined,
          role: data.role as UserRole,
          password: data.password,
          specialties: isSpecialist ? data.specialties : undefined,
        },
        {
          onSuccess: () => navigate('/users'),
          onError: handleError,
        }
      )
    }
  })

  return {
    form,
    onSubmit,
    isEditing,
    isSpecialist,
    isLoadingUser,
    isPending: isCreating || isUpdating,
    serverError,
    activeServices,
    goBack: () => navigate('/users'),
  }
}
