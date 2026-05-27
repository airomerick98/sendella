import { AppointmentForm } from '../components/AppointmentForm'
import { Sidebar } from '@/app/layouts/Sidebar'
import { useAuthStore } from '@/core/store/authStore'

export const RegisterAppointment = () => {
  const token = useAuthStore((s) => s.token)
  const isAuthenticated = !!token

  const content = (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">SANBELLA</h1>
        <p className="text-sm text-gray-500">Sistema de reservas de citas</p>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <AppointmentForm />
      </div>
    </div>
  )

  if (isAuthenticated) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 bg-gray-50 p-8">
          {content}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      {content}
    </div>
  )
}
