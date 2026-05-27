import { api } from '@/core/api/api'

interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
}

export const login = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  if (import.meta.env.DEV
    && payload.email === 'admin@gmail.com'
    && payload.password === 'Admin1234'
  ) {
    return { token: 'mock-token-dev' }
  }

  const response = await api.post<LoginResponse>('/auth/login', payload)
  return response.data
}

export const forgotPassword = async (_email: string): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) return

  await api.post('/auth/forgot-password', { email: _email })
}

interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}

export const changePassword = async (
  _payload: ChangePasswordPayload
): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) return

  await api.post('/auth/change-password', _payload)
}
