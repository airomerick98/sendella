import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/core/store/authStore'

export const PublicRoute = () => {
  const token = useAuthStore((s) => s.token)
  return token ? <Navigate to="/users" replace /> : <Outlet />
}
