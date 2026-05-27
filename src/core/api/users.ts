import { api } from '@/core/api/api'
import type {
  User,
  CreateUserPayload,
  UpdateUserPayload,
  UserStatus,
} from '@/core/types/user'
import { MOCK_USERS } from '@/shared/mocks/users'

export const getUsers = async (): Promise<User[]> => {
  if (import.meta.env.DEV) return MOCK_USERS

  const response = await api.get<User[]>('/users')
  return response.data
}

export const getUserById = async (id: number): Promise<User> => {
  if (import.meta.env.DEV) {
    const user = MOCK_USERS.find((u) => u.id === id)
    if (user) return user
  }

  const response = await api.get<User>(`/users/${id}`)
  return response.data
}

export const createUser = async (payload: CreateUserPayload): Promise<User> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) {
    const newUser: User = {
      id: Date.now(),
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      documentType: payload.documentType,
      documentNumber: payload.documentNumber,
      phone: payload.phone,
      role: payload.role,
      status: 'ACTIVE',
      specialties: payload.specialties,
    }
    MOCK_USERS.push(newUser)
    return newUser
  }

  const response = await api.post<User>('/users', payload)
  return response.data
}

export const updateUser = async (
  id: number,
  payload: UpdateUserPayload
): Promise<User> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) {
    const index = MOCK_USERS.findIndex((u) => u.id === id)
    if (index !== -1) {
      MOCK_USERS[index] = { ...MOCK_USERS[index], ...payload }
      return MOCK_USERS[index]
    }
  }

  const response = await api.put<User>(`/users/${id}`, payload)
  return response.data
}

export const updateUserStatus = async (
  id: number,
  status: UserStatus
): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) {
    const user = MOCK_USERS.find((u) => u.id === id)
    if (user) user.status = status
    return
  }

  await api.patch(`/users/${id}/status`, { status })
}

export const generateNewPassword = async (id: number): Promise<void> => {
  // TODO: quitar mock cuando el servicio esté disponible
  if (import.meta.env.DEV) return

  await api.post(`/users/${id}/generate-password`)
}
