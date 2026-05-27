import { AuthLayout } from '@/app/layouts/AuthLayout'
import { LoginForm } from '../components/LoginForm'

export const LoginPage = () => {
  return (
    <AuthLayout title="Iniciar sesión">
      <LoginForm />
    </AuthLayout>
  )
}