import { addDays, format } from 'date-fns'
import type { Service, ServiceSpecialist } from '@/core/types/service'
import type { TimeSlot } from '@/core/types/appointment'

export const MOCK_SERVICES: Service[] = [
  { id: 1, name: 'Corte de cabello', description: 'Corte profesional para dama o caballero', price: 35, duration: 30, status: 'ACTIVE' },
  { id: 2, name: 'Tinte y coloración', description: 'Coloración completa con productos premium', price: 120, duration: 90, status: 'ACTIVE' },
  { id: 3, name: 'Manicure', description: 'Manicure clásico con esmaltado', price: 25, duration: 45, status: 'ACTIVE' },
  { id: 4, name: 'Pedicure', description: 'Pedicure completo con tratamiento hidratante', price: 30, duration: 50, status: 'ACTIVE' },
  { id: 5, name: 'Tratamiento facial', description: 'Limpieza profunda e hidratación facial', price: 80, duration: 60, status: 'ACTIVE' },
]

export const MOCK_SPECIALISTS_BY_SERVICE: Record<number, ServiceSpecialist[]> = {
  1: [
    { id: 3, firstName: 'Andrés', lastName: 'Ramírez' },
    { id: 4, firstName: 'Valeria', lastName: 'Torres' },
  ],
  2: [
    { id: 4, firstName: 'Valeria', lastName: 'Torres' },
  ],
  3: [
    { id: 3, firstName: 'Andrés', lastName: 'Ramírez' },
    { id: 4, firstName: 'Valeria', lastName: 'Torres' },
  ],
  4: [
    { id: 4, firstName: 'Valeria', lastName: 'Torres' },
  ],
  5: [
    { id: 3, firstName: 'Andrés', lastName: 'Ramírez' },
  ],
}

// Genera fechas disponibles: días pares de hoy hasta +15 días
export const getMockAvailableDates = (from: string, to: string): string[] => {
  const result: string[] = []
  const start = new Date(from)
  const end = new Date(to)
  let current = new Date(start)
  while (current <= end) {
    if (current.getDate() % 2 === 0) {
      result.push(format(current, 'yyyy-MM-dd'))
    }
    current = addDays(current, 1)
  }
  return result
}

// Genera horarios mock para un día (09:00 – 17:30 cada 30 min, algunos no disponibles)
export const getMockAvailableSlots = (date: string): TimeSlot[] => {
  const hours = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30']
  // Hace que algunos slots no estén disponibles según el día del mes
  const day = new Date(date).getDate()
  return hours.map((time, i) => ({ time, available: (i + day) % 3 !== 0 }))
}
