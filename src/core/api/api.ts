import axios from 'axios'
import { useAuthStore } from '@/core/store/authStore'
import { ApiError, getApiErrorMessage } from '@/core/api/errors'
import { navigate } from '@/core/utils/navigation'

export const api = axios.create({
  baseURL: import.meta.env.VITE_URL_SANBELLA,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status: number = error.response?.status ?? 500
    const message = getApiErrorMessage(status)

    // Token expirado en rutas protegidas → cerrar sesión sin recargar la página
    if (status === 401 && !error.config?.url?.includes('/auth/')) {
      useAuthStore.getState().logout()
      navigate('/')
    }

    return Promise.reject(new ApiError(status, message))
  }
)