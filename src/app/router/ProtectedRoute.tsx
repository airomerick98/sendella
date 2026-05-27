import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/core/store/authStore'

export const ProtectedRoute = () => {
  const token = useAuthStore((s) => s.token)
  return token ? <Outlet /> : <Navigate to="/" replace />
}
