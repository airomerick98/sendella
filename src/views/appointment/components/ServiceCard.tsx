import type { Service } from '@/core/types/service'

interface Props {
  service: Service
  onSelect: (service: Service) => void
}

export const ServiceCard = ({ service, onSelect }: Props) => (
  <button
    type="button"
    onClick={() => onSelect(service)}
    className="rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:border-black hover:shadow-md"
  >
    <h3 className="font-semibold text-gray-900">{service.name}</h3>

    <p className="mt-1 text-sm text-gray-500 line-clamp-2">
      {service.description}
    </p>

    <div className="mt-4 flex items-center justify-between text-sm">
      <span className="font-medium text-gray-900">
        S/ {service.price.toFixed(2)}
      </span>
      <span className="text-gray-400">{service.duration} min</span>
    </div>
  </button>
)
