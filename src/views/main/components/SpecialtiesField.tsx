import type { UseFormRegister } from 'react-hook-form'
import type { Service } from '@/core/types/service'
import type { UserFormValues } from '../hooks/useUserForm'

interface Props {
  services: Service[]
  register: UseFormRegister<UserFormValues>
}

export const SpecialtiesField = ({ services, register }: Props) => {
  return (
    <div className="md:col-span-2 rounded-xl border border-gray-200 p-4">
      <p className="mb-3 text-sm font-medium text-gray-700">Especialidades</p>
      {services.length === 0 ? (
        <p className="text-sm text-gray-400">No hay servicios activos disponibles.</p>
      ) : (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {services.map((service) => (
            <label
              key={service.id}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm transition hover:bg-gray-50 has-[:checked]:border-black has-[:checked]:bg-black/5"
            >
              <input
                type="checkbox"
                value={String(service.id)}
                className="accent-black"
                {...register('specialties')}
              />
              <span>{service.name}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
