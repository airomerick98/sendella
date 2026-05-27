import { Button } from '@/shared/ui/button'
import { DataTable } from '@/shared/ui/table/ui-table'
import { UserRowActions } from '../components/UserRowActions'
import { UserStatusBadge } from '../components/UserStatusBadge'
import { useUsersPage } from '../hooks/useUsersPage'
import type { User } from '@/core/types/user'

export const UsersPage = () => {
  const {
    users,
    isLoading,
    isGeneratingPassword,
    handleStatusChange,
    handleGeneratePassword,
    goToCreateUser,
    goToEditUser,
  } = useUsersPage()

  const columns = [
    {
      key: 'name',
      title: 'Usuario',
      render: (user: User) => (
        <div>
          <p className="font-medium">{user.firstName} {user.lastName}</p>
          <p className="text-xs text-gray-400">{user.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      title: 'Rol',
      render: (user: User) => (
        <span className="text-sm text-gray-600">{user.role}</span>
      ),
    },
    {
      key: 'status',
      title: 'Estado',
      render: (user: User) => <UserStatusBadge status={user.status} />,
    },
    {
      key: 'actions',
      title: 'Acciones',
      className: 'text-right',
      render: (user: User) => (
        <UserRowActions
          user={user}
          isGeneratingPassword={isGeneratingPassword}
          onStatusChange={handleStatusChange}
          onEdit={goToEditUser}
          onGeneratePassword={handleGeneratePassword}
        />
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Usuarios</h1>
          <p className="text-gray-500">Administra las cuentas del personal.</p>
        </div>

        <Button onClick={goToCreateUser}>
          Registrar usuario
        </Button>
      </div>

      <DataTable
        data={users}
        columns={columns}
        loading={isLoading}
      />
    </div>
  )
}
