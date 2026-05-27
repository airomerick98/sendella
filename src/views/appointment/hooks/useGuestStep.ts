import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useBookingStore } from '@/core/store/bookingStore'
import { useSendGuestCode, useVerifyGuestCode } from '@/core/hooks/useAppointments'
import { ApiError } from '@/core/api/errors'
import { useBookingFlow } from './useBookingFlow'
import type { GuestInfo } from '@/core/types/appointment'

export interface GuestFormValues extends GuestInfo {
  code: string
}

export const useGuestStep = () => {
  const { goNext, goBack } = useBookingFlow()
  const { setGuestInfo, setGuestVerified } = useBookingStore()

  const [codeSent, setCodeSent] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const { mutate: sendCode, isPending: isSendingCode } = useSendGuestCode()
  const { mutate: verifyCode, isPending: isVerifyingCode } = useVerifyGuestCode()

  const form = useForm<GuestFormValues>({
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      code: '',
    },
  })

  const handleSendCode = form.handleSubmit((data) => {
    setServerError(null)
    sendCode(data.email, {
      onSuccess: () => setCodeSent(true),
      onError: (error) => {
        // 403 = correo suspendido
        setServerError(
          error instanceof ApiError
            ? error.message
            : 'Ocurrió un error inesperado.'
        )
      },
    })
  })

  const handleVerifyCode = () => {
    const { email, code, firstName, lastName, phone } = form.getValues()
    setServerError(null)

    verifyCode(
      { email, code },
      {
        onSuccess: () => {
          setGuestInfo({ firstName, lastName, phone, email })
          setGuestVerified(true)
          goNext()
        },
        onError: (error) => {
          setServerError(
            error instanceof ApiError ? error.message : 'Código inválido.'
          )
        },
      }
    )
  }

  return {
    form,
    codeSent,
    serverError,
    isSendingCode,
    isVerifyingCode,
    handleSendCode,
    handleVerifyCode,
    goBack,
  }
}
