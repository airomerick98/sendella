import { DayPicker } from 'react-day-picker'
import { parseISO, format } from 'date-fns'
import { es } from 'date-fns/locale'
import 'react-day-picker/dist/style.css'
import { Select } from '@/shared/ui/select'
import { AppointmentStatusBadge } from './AppointmentStatusBadge'
import { AppointmentRowActions } from './AppointmentRowActions'
import { STATUS_FILTER_OPTIONS } from '@/core/constants/agenda'
import type { AgendaStatus, Appointment } from '@/core/types/appointment'

interface Props {
  allAppointments: Appointment[]
  filteredAppointments: Appointment[]
  selectedDate: string
  statusFilter: AgendaStatus | 'ALL'
  onDateChange: (date: string) => void
  onStatusFilterChange: (value: AgendaStatus | 'ALL') => void
  onAttendance: (id: number) => void
  onCancel: (appointment: Appointment) => void
  onReschedule: (appointment: Appointment) => void
}

export const AppointmentCalendarView = ({
  allAppointments,
  filteredAppointments,
  selectedDate,
  statusFilter,
  onDateChange,
  onStatusFilterChange,
  onAttendance,
  onCancel,
  onReschedule,
}: Props) => {
  const datesWithAppointments = new Set(allAppointments.map((a) => a.date))

  const selectedDateObj = parseISO(selectedDate)

  const hasAppointments = (date: Date) =>
    datesWithAppointments.has(format(date, 'yyyy-MM-dd'))

  return (
    <div className="flex gap-6">
      {/* Calendario */}
      <div className="shrink-0">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <DayPicker
            mode="single"
            selected={selectedDateObj}
            onSelect={(date) => {
              if (date) onDateChange(format(date, 'yyyy-MM-dd'))
            }}
            locale={es}
            modifiers={{ hasAppointments }}
            modifiersClassNames={{
              hasAppointments: 'font-bold underline decoration-2 decoration-black',
            }}
          />
        </div>
      </div>

      {/* Lista de citas del día */}
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-700">
            {format(selectedDateObj, "EEEE, d 'de' MMMM yyyy", { locale: es })}
            <span className="ml-2 font-normal text-gray-400">
              ({filteredAppointments.length} cita
              {filteredAppointments.length !== 1 ? 's' : ''})
            </span>
          </h2>
          <div className="w-48">
            <Select
              options={STATUS_FILTER_OPTIONS}
              value={statusFilter}
              onChange={(e) =>
                onStatusFilterChange(e.target.value as AgendaStatus | 'ALL')
              }
            />
          </div>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-sm text-gray-400">
            No hay citas para este día.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredAppointments.map((a) => (
              <div
                key={a.id}
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold text-gray-900">
                        {a.time}
                      </span>
                      <AppointmentStatusBadge status={a.status} />
                    </div>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">
                        {a.client.firstName} {a.client.lastName}
                      </span>
                      <span className="mx-1 text-gray-300">·</span>
                      {a.client.phone}
                    </p>
                    <p className="text-sm text-gray-500">
                      {a.service.name}
                      <span className="ml-1 text-gray-400">
                        ({a.service.duration} min)
                      </span>
                      <span className="mx-1 text-gray-300">·</span>
                      {a.specialist.firstName} {a.specialist.lastName}
                    </p>
                  </div>

                  <AppointmentRowActions
                    appointment={a}
                    onAttendance={onAttendance}
                    onCancel={onCancel}
                    onReschedule={onReschedule}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
