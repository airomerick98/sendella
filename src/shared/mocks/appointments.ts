import { format, addDays } from 'date-fns'
import type { Appointment } from '@/core/types/appointment'

const today = format(new Date(), 'yyyy-MM-dd')
const tomorrow = format(addDays(new Date(), 1), 'yyyy-MM-dd')
const yesterday = format(addDays(new Date(), -1), 'yyyy-MM-dd')

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 1,
    date: today,
    time: '09:00',
    client: { id: 1, firstName: 'María', lastName: 'García', email: 'maria@gmail.com', phone: '987654321' },
    service: { id: 1, name: 'Masaje relajante', duration: 60 },
    specialist: { id: 3, firstName: 'Andrés', lastName: 'Quispe' },
    status: 'PENDING',
  },
  {
    id: 2,
    date: today,
    time: '10:30',
    client: { id: 2, firstName: 'Roberto', lastName: 'Sánchez', email: 'roberto@gmail.com', phone: '912345678' },
    service: { id: 2, name: 'Tratamiento facial', duration: 45 },
    specialist: { id: 3, firstName: 'Andrés', lastName: 'Quispe' },
    status: 'WAITING',
  },
  {
    id: 3,
    date: today,
    time: '11:00',
    client: { id: 3, firstName: 'Claudia', lastName: 'Vargas', email: 'claudia@gmail.com', phone: '945678123' },
    service: { id: 3, name: 'Depilación', duration: 30 },
    specialist: { id: 4, firstName: 'Valeria', lastName: 'Ramos' },
    status: 'PENDING',
  },
  {
    id: 4,
    date: today,
    time: '14:00',
    client: { id: 4, firstName: 'Luis', lastName: 'Paredes', email: 'luis@gmail.com', phone: '956781234' },
    service: { id: 1, name: 'Masaje relajante', duration: 60 },
    specialist: { id: 3, firstName: 'Andrés', lastName: 'Quispe' },
    status: 'CANCELLED',
  },
  {
    id: 5,
    date: today,
    time: '15:30',
    client: { id: 5, firstName: 'Patricia', lastName: 'Luna', email: 'patricia@gmail.com', phone: '923456781' },
    service: { id: 2, name: 'Tratamiento facial', duration: 45 },
    specialist: { id: 4, firstName: 'Valeria', lastName: 'Ramos' },
    status: 'PENDING',
  },
  {
    id: 6,
    date: yesterday,
    time: '10:00',
    client: { id: 6, firstName: 'Diego', lastName: 'Castro', email: 'diego@gmail.com', phone: '934567812' },
    service: { id: 3, name: 'Depilación', duration: 30 },
    specialist: { id: 3, firstName: 'Andrés', lastName: 'Quispe' },
    status: 'COMPLETED',
  },
  {
    id: 7,
    date: tomorrow,
    time: '09:30',
    client: { id: 7, firstName: 'Ana', lastName: 'Flores', email: 'ana@gmail.com', phone: '967891234' },
    service: { id: 1, name: 'Masaje relajante', duration: 60 },
    specialist: { id: 4, firstName: 'Valeria', lastName: 'Ramos' },
    status: 'PENDING',
  },
  {
    id: 8,
    date: tomorrow,
    time: '11:30',
    client: { id: 8, firstName: 'Miguel', lastName: 'Torres', email: 'miguel@gmail.com', phone: '978912345' },
    service: { id: 2, name: 'Tratamiento facial', duration: 45 },
    specialist: { id: 3, firstName: 'Andrés', lastName: 'Quispe' },
    status: 'RESCHEDULED',
  },
]
