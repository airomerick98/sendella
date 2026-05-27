export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'BLOCKED'
export type UserRole = 'ADMIN' | 'RECEPTIONIST' | 'SPECIALIST'

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  documentType?: string
  documentNumber?: string
  phone?: string
  role: UserRole
  status: UserStatus
  specialties?: string[]
}

export interface CreateUserPayload {
  firstName: string
  lastName: string
  email: string
  documentType?: string
  documentNumber?: string
  phone?: string
  role: UserRole
  password: string
  specialties?: string[]
}

export interface UpdateUserPayload {
  firstName: string
  lastName: string
  email: string
  documentType?: string
  documentNumber?: string
  phone?: string
  role: UserRole
  specialties?: string[]
}
