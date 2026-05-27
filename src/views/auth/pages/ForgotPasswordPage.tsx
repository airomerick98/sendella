import { AuthLayout } from '@/app/layouts/AuthLayout'

import { ForgotPasswordForm } from '../components/ForgotPasswordForm'

export const ForgotPasswordPage = () => {
  return (
    <AuthLayout>
      <ForgotPasswordForm />
    </AuthLayout>
  )
}