import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

type DocumentType = 'DNI' | 'CE' | 'PASSPORT' | ''

export const getDocumentNumberRules = (type: DocumentType) => {
  if (type === 'DNI')      return { pattern: { value: /^\d{8}$/, message: 'El DNI debe tener 8 dígitos' } }
  if (type === 'CE')       return { pattern: { value: /^[A-Za-z0-9]{6,12}$/, message: 'El CE debe tener entre 6 y 12 caracteres' } }
  if (type === 'PASSPORT') return { pattern: { value: /^[A-Za-z0-9]{6,12}$/, message: 'El pasaporte debe tener entre 6 y 12 caracteres' } }
  return {}
}

const CONFIG: Record<DocumentType, { maxLength: number; inputMode: InputHTMLAttributes<HTMLInputElement>['inputMode']; placeholder: string }> = {
  DNI:      { maxLength: 8,  inputMode: 'numeric', placeholder: '12345678' },
  CE:       { maxLength: 12, inputMode: 'text',    placeholder: 'Ej. 000123456' },
  PASSPORT: { maxLength: 12, inputMode: 'text',    placeholder: 'Ej. AB123456' },
  '':       { maxLength: 20, inputMode: 'text',    placeholder: 'Número de documento' },
}

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  documentType?: DocumentType
}

export const DocumentNumberTextField = forwardRef<HTMLInputElement, Props>(
  ({ label, error, documentType = '', className = '', ...props }, ref) => {
    const config = CONFIG[documentType]

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}
        <input
          ref={ref}
          type="text"
          inputMode={config.inputMode}
          maxLength={config.maxLength}
          placeholder={config.placeholder}
          className={`w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black ${error ? 'border-red-500' : ''} ${className}`}
          {...props}
        />
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>
    )
  }
)

DocumentNumberTextField.displayName = 'DocumentNumberTextField'
