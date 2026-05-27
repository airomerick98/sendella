export interface Service {
  id: number
  name: string
  description: string
  price: number
  duration: number // minutos
  status: 'ACTIVE' | 'INACTIVE'
}

export interface ServiceSpecialist {
  id: number
  firstName: string
  lastName: string
}
