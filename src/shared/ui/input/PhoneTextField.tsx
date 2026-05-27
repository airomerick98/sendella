import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

export const PHONE_RULES = {
  pattern: { value: /^[0-9]{9}$/, message: 'Debe contener 9 dígitos' },
}

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const PhoneTextField = forwardRef<HTMLInputElement, Props>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}
        <input
          ref={ref}
          type="tel"
          inputMode="numeric"
          maxLength={9}
          placeholder="999999999"
          className={`w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black ${error ? 'border-red-500' : ''} ${className}`}
          {...props}
        />
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>
    )
  }
)

PhoneTextField.displayName = 'PhoneTextField'
