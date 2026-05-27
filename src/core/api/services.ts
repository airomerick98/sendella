import { api } from '@/core/api/api'
import type { Service, ServiceSpecialist } from '@/core/types/service'
// TODO: quitar mocks cuando el servicio esté disponible
import { MOCK_SERVICES, MOCK_SPECIALISTS_BY_SERVICE } from '@/shared/mocks/services'

export const getActiveServices = async (): Promise<Service[]> => {
  if (import.meta.env.DEV) return MOCK_SERVICES

  const response = await api.get<Service[]>('/services?status=ACTIVE')
  return response.data
}

export const getServiceSpecialists = async (
  serviceId: number
): Promise<ServiceSpecialist[]> => {
  if (import.meta.env.DEV) return MOCK_SPECIALISTS_BY_SERVICE[serviceId] ?? []

  const response = await api.get<ServiceSpecialist[]>(
    `/services/${serviceId}/specialists?status=ACTIVE`
  )
  return response.data
}
