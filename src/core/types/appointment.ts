export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED'

// --- Agenda ---
export type AgendaStatus = 'PENDING' | 'WAITING' | 'CANCELLED' | 'COMPLETED' | 'RESCHEDULED'

export type CancelReason = 'CLIENT_CANCELLED' | 'LOCAL_ISSUE' | 'OTHER'

export interface Appointment {
  id: number
  date: string   // yyyy-MM-dd
  time: string   // HH:mm
  client: { id: number; firstName: string; lastName: string; email: string; phone: string }
  service: { id: number; name: string; duration: number }
  specialist: { id: number; firstName: string; lastName: string }
  status: AgendaStatus
}

export interface CancelAppointmentPayload {
  reason: CancelReason
  detail?: string
}

export interface RescheduleAppointmentPayload {
  date: string
  time: string
  specialistId: number
}

export interface TimeSlot {
  time: string // "HH:mm"
  available: boolean
}

export interface GuestInfo {
  firstName: string
  lastName: string
  phone: string
  email: string
}

export interface CreateAppointmentPayload {
  serviceId: number
  specialistId: number | null // null = cualquiera
  date: string // yyyy-MM-dd
  time: string // HH:mm
  guestInfo?: GuestInfo
  guestCode?: string
}
