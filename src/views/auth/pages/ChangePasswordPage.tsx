import { AuthLayout } from '@/app/layouts/AuthLayout'
import { ChangePasswordForm } from '../components/ChangePasswordForm'

export const ChangePasswordPage = () => {
  return (
    <AuthLayout>
      <ChangePasswordForm />
    </AuthLayout>
  )
}
