import { Button } from '@/shared/ui/button'
import { Input, EmailTextField, PhoneTextField, DocumentNumberTextField, PassworTextField, PHONE_RULES, getDocumentNumberRules } from '@/shared/ui/input'
import { Select } from '@/shared/ui/select'
import { useUserForm, PASSWORD_RULES } from '../hooks/useUserForm'
import { SpecialtiesField } from './SpecialtiesField'
import { DOCUMENT_OPTIONS, ROLE_OPTIONS } from '@/core/constants/user'
import { EMAIL_RULES, MESSAGES } from '@/core/constants/validations'
import { RiArrowLeftLine } from 'react-icons/ri'

interface Props {
  userId?: number
}

export const UserForm = ({ userId }: Props) => {
  const {
    form,
    onSubmit,
    isEditing,
    isSpecialist,
    isLoadingUser,
    isPending,
    serverError,
    activeServices,
    goBack,
  } = useUserForm(userId)

  const { register, formState: { errors }, watch } = form
  const documentType = watch('documentType') as 'DNI' | 'CE' | 'PASSPORT' | ''

  if (isLoadingUser) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm text-sm text-gray-500">
        Cargando datos del usuario...
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 w-[1300px] mx-auto">
      <button
        type="button"
        onClick={goBack}
        className="flex w-fit items-center gap-1.5 text-sm text-gray-500 transition hover:text-gray-900"
      >
        <RiArrowLeftLine size={16} />
        Volver
      </button>

    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">
          {isEditing ? 'Editar usuario' : 'Registrar usuario'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {isEditing
            ? 'Modifica la información del usuario.'
            : 'Completa la información del nuevo usuario.'}
        </p>
      </div>

      {serverError && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Nombres */}
        <Input
          label="Nombres"
          placeholder="Ingresa nombres"
          error={errors.firstName?.message}
          {...register('firstName', { required: MESSAGES.required.firstName })}
        />

        {/* Apellidos */}
        <Input
          label="Apellidos"
          placeholder="Ingresa apellidos"
          error={errors.lastName?.message}
          {...register('lastName', { required: MESSAGES.required.lastName })}
        />

        {/* Correo */}
        <div className="md:col-span-2">
          <EmailTextField
            label="Correo"
            placeholder="correo@gmail.com"
            error={errors.email?.message}
            {...register('email', EMAIL_RULES)}
          />
        </div>

        {/* Tipo documento */}
        <Select
          label="Tipo de documento"
          options={DOCUMENT_OPTIONS}
          error={errors.documentType?.message}
          {...register('documentType')}
        />

        {/* Número documento */}
        <DocumentNumberTextField
          label="Número de documento"
          documentType={documentType}
          error={errors.documentNumber?.message}
          {...register('documentNumber', getDocumentNumberRules(documentType))}
        />

        {/* Celular */}
        <div className="md:col-span-2">
          <PhoneTextField
            label="Número de celular"
            error={errors.phone?.message}
            {...register('phone', PHONE_RULES)}
          />
        </div>

        {/* Rol */}
        <div className="md:col-span-2">
          <Select
            label="Rol"
            options={ROLE_OPTIONS}
            error={errors.role?.message}
            {...register('role', { required: MESSAGES.required.role })}
          />
        </div>

        {/* Contraseña — solo en creación */}
        {!isEditing && (
          <div className="md:col-span-2">
            <PassworTextField
              label="Contraseña"
              placeholder="********"
              error={errors.password?.message}
              {...register('password', PASSWORD_RULES)}
            />
          </div>
        )}

        {/* Especialidades — solo si rol es Especialista */}
        {isSpecialist && (
          <SpecialtiesField services={activeServices} register={register} />
        )}

        {/* Actions */}
        <div className="md:col-span-2 flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={goBack}>
            Cancelar
          </Button>

          <Button type="submit" loading={isPending}>
            {isEditing ? 'Guardar cambios' : 'Registrar usuario'}
          </Button>
        </div>
      </form>
    </div>
    </div>
  )
}
