import { DataTable } from '@/shared/ui/table'
import { Select } from '@/shared/ui/select'
import { AppointmentStatusBadge } from './AppointmentStatusBadge'
import { AppointmentRowActions } from './AppointmentRowActions'
import { STATUS_FILTER_OPTIONS } from '@/core/constants/agenda'
import type { AgendaStatus, Appointment } from '@/core/types/appointment'

interface Props {
  appointments: Appointment[]
  isLoading: boolean
  statusFilter: AgendaStatus | 'ALL'
  onStatusFilterChange: (value: AgendaStatus | 'ALL') => void
  onAttendance: (id: number) => void
  onCancel: (appointment: Appointment) => void
  onReschedule: (appointment: Appointment) => void
}

export const AppointmentTable = ({
  appointments,
  isLoading,
  statusFilter,
  onStatusFilterChange,
  onAttendance,
  onCancel,
  onReschedule,
}: Props) => {
  const columns = [
    {
      key: 'date',
      title: 'Fecha',
      render: (row: Appointment) => (
        <span className="font-medium">{row.date}</span>
      ),
    },
    {
      key: 'time',
      title: 'Hora',
      render: (row: Appointment) => row.time,
    },
    {
      key: 'client',
      title: 'Cliente',
      render: (row: Appointment) => (
        <div>
          <p className="font-medium text-gray-900">
            {row.client.firstName} {row.client.lastName}
          </p>
          <p className="text-xs text-gray-400">{row.client.phone}</p>
        </div>
      ),
    },
    {
      key: 'service',
      title: 'Servicio',
      render: (row: Appointment) => (
        <div>
          <p>{row.service.name}</p>
          <p className="text-xs text-gray-400">{row.service.duration} min</p>
        </div>
      ),
    },
    {
      key: 'specialist',
      title: 'Especialista',
      render: (row: Appointment) =>
        `${row.specialist.firstName} ${row.specialist.lastName}`,
    },
    {
      key: 'status',
      title: 'Estado',
      render: (row: Appointment) => (
        <AppointmentStatusBadge status={row.status} />
      ),
    },
    {
      key: 'actions',
      title: '',
      className: 'w-64',
      render: (row: Appointment) => (
        <AppointmentRowActions
          appointment={row}
          onAttendance={onAttendance}
          onCancel={onCancel}
          onReschedule={onReschedule}
        />
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {appointments.length} cita{appointments.length !== 1 ? 's' : ''}
        </p>
        <div className="w-52">
          <Select
            options={STATUS_FILTER_OPTIONS}
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as AgendaStatus | 'ALL')
            }
          />
        </div>
      </div>

      <DataTable
        data={appointments}
        columns={columns}
        loading={isLoading}
        emptyMessage="No hay citas que coincidan con el filtro."
      />
    </div>
  )
}
