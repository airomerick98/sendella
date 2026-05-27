import { RiTableLine, RiCalendarLine } from 'react-icons/ri'
import { Button } from '@/shared/ui/button'
import { AppointmentTable } from '../components/AppointmentTable'
import { AppointmentCalendarView } from '../components/AppointmentCalendarView'
import { CancelModal } from '../components/CancelModal'
import { RescheduleModal } from '../components/RescheduleModal'
import { useAgendaPage } from '../hooks/useAgendaPage'

export const AgendaPage = () => {
  const {
    viewMode,
    setViewMode,
    selectedDate,
    setSelectedDate,
    statusFilter,
    setStatusFilter,
    appointments,
    filtered,
    isLoading,
    appointmentToCancel,
    setAppointmentToCancel,
    appointmentToReschedule,
    setAppointmentToReschedule,
    handleRegisterAttendance,
  } = useAgendaPage()

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agenda</h1>
          <p className="text-sm text-gray-500">
            Control y seguimiento de citas
          </p>
        </div>

        {/* Toggle vista */}
        <div className="flex rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              viewMode === 'table'
                ? 'bg-black text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <RiTableLine size={16} />
            Lista
          </button>
          <button
            type="button"
            onClick={() => setViewMode('calendar')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              viewMode === 'calendar'
                ? 'bg-black text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <RiCalendarLine size={16} />
            Calendario
          </button>
        </div>
      </div>

      {/* Contenido */}
      {viewMode === 'table' ? (
        <AppointmentTable
          appointments={filtered}
          isLoading={isLoading}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onAttendance={handleRegisterAttendance}
          onCancel={setAppointmentToCancel}
          onReschedule={setAppointmentToReschedule}
        />
      ) : (
        <AppointmentCalendarView
          allAppointments={appointments}
          filteredAppointments={filtered}
          selectedDate={selectedDate}
          statusFilter={statusFilter}
          onDateChange={setSelectedDate}
          onStatusFilterChange={setStatusFilter}
          onAttendance={handleRegisterAttendance}
          onCancel={setAppointmentToCancel}
          onReschedule={setAppointmentToReschedule}
        />
      )}

      {/* Modales */}
      <CancelModal
        appointment={appointmentToCancel}
        onClose={() => setAppointmentToCancel(null)}
      />
      <RescheduleModal
        appointment={appointmentToReschedule}
        onClose={() => setAppointmentToReschedule(null)}
      />
    </div>
  )
}
