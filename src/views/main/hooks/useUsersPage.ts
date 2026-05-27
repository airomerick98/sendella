import { useNavigate } from 'react-router-dom'
import { useGeneratePassword, useGetUsers, useUpdateUserStatus } from '@/core/hooks/useUsers'
import { toast } from '@/core/utils/toast'
import type { UserStatus } from '@/core/types/user'

export const useUsersPage = () => {
  const navigate = useNavigate()
  const { data: users = [], isLoading } = useGetUsers()
  const { mutate: changeStatus } = useUpdateUserStatus()
  const { mutate: generatePassword, isPending: isGeneratingPassword } = useGeneratePassword()

  const handleStatusChange = (id: number, status: UserStatus) => {
    changeStatus(
      { id, status },
      {
        onSuccess: () => toast.success('Estado del usuario actualizado.'),
        onError: () => toast.error('No se pudo actualizar el estado.'),
      }
    )
  }

  const handleGeneratePassword = (id: number) => {
    generatePassword(id, {
      onSuccess: () => toast.success('Nueva contraseña generada y enviada al correo del usuario.'),
      onError: () => toast.error('No se pudo generar la contraseña.'),
    })
  }

  return {
    users,
    isLoading,
    isGeneratingPassword,
    handleStatusChange,
    handleGeneratePassword,
    goToCreateUser: () => navigate('/create-user'),
    goToEditUser: (id: number) => navigate(`/edit-user/${id}`),
  }
}
