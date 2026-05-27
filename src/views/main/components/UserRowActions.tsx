import { Button } from '@/shared/ui/button'
import { Select } from '@/shared/ui/select'
import type { User, UserStatus } from '@/core/types/user'

const STATUS_OPTIONS = [
  { value: 'ACTIVE', label: 'Activo' },
  { value: 'INACTIVE', label: 'Inactivo' },
  { value: 'BLOCKED', label: 'Bloqueado' },
]

interface Props {
  user: User
  isGeneratingPassword: boolean
  onStatusChange: (id: number, status: UserStatus) => void
  onEdit: (id: number) => void
  onGeneratePassword: (id: number) => void
}

export const UserRowActions = ({
  user,
  isGeneratingPassword,
  onStatusChange,
  onEdit,
  onGeneratePassword,
}: Props) => {
  return (
    <div className="flex items-center justify-end gap-2">
      <Select
        options={STATUS_OPTIONS}
        value={user.status}
        onChange={(e) => onStatusChange(user.id, e.target.value as UserStatus)}
        className="h-8 w-32 text-sm"
      />

      <Button size="sm" variant="outline" onClick={() => onEdit(user.id)}>
        Editar
      </Button>

      <Button
        size="sm"
        variant="secondary"
        disabled={isGeneratingPassword}
        onClick={() => onGeneratePassword(user.id)}
      >
        Nueva clave
      </Button>
    </div>
  )
}
