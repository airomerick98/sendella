import { useToastStore } from '@/core/store/toastStore'

// Llamable desde cualquier lugar fuera de React (hooks, mutaciones, interceptores)
export const toast = {
  success: (message: string) => useToastStore.getState().add('success', message),
  error: (message: string) => useToastStore.getState().add('error', message),
  info: (message: string) => useToastStore.getState().add('info', message),
}
