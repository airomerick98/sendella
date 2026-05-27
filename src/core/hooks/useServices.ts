import { useQuery } from '@tanstack/react-query'
import { getActiveServices, getServiceSpecialists } from '@/core/api/services'

export const useGetActiveServices = () =>
  useQuery({
    queryKey: ['services', 'active'],
    queryFn: getActiveServices,
  })

export const useGetServiceSpecialists = (serviceId: number | null) =>
  useQuery({
    queryKey: ['services', serviceId, 'specialists'],
    queryFn: () => getServiceSpecialists(serviceId!),
    enabled: !!serviceId,
  })
