import { useGetActiveServices } from '@/core/hooks/useServices'
import { useBookingStore } from '@/core/store/bookingStore'
import { useBookingFlow } from '../../hooks/useBookingFlow'
import { ServiceCard } from '../ServiceCard'
import type { Service } from '@/core/types/service'

export const ServiceStep = () => {
  const { data: services = [], isLoading } = useGetActiveServices()
  const { selectService } = useBookingStore()
  const { goNext } = useBookingFlow()

  const handleSelect = (service: Service) => {
    selectService(service)
    goNext()
  }

  if (isLoading) {
    return <p className="text-sm text-gray-400">Cargando servicios...</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} onSelect={handleSelect} />
      ))}
    </div>
  )
}
