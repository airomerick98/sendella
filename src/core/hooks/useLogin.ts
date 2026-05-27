import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { useAuthStore } from '../store/authStore'
import { toast } from '../utils/toast'

export const useLogin = () => {
  const navigate = useNavigate()
  const setToken = useAuthStore((s) => s.setToken)

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setToken(data.token)
      toast.success('Bienvenido al sistema.')
      navigate('/users')
    },
  })
}
