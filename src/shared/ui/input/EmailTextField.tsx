import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'
  
  interface EmailInputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
  }
  
  export const EmailTextField =
    forwardRef<
      HTMLInputElement,
      EmailInputProps
    >(
      (
        {
          label,
          error,
          className = '',
          ...props
        },
        ref
      ) => {
        return (
          <div className="flex flex-col gap-1">
            {/* Label */}
            {label && (
              <label className="text-sm font-medium text-gray-700">
                {label}
              </label>
            )}
  
            {/* Input */}
            <input
              ref={ref}
              type="email"
              className={`
                w-full rounded-xl border border-gray-300
                px-4 py-3 outline-none transition
                focus:border-black
                ${error ? 'border-red-500' : ''}
                ${className}
              `}
              {...props}
            />
  
            {/* Error */}
            {error && (
              <span className="text-sm text-red-500">
                {error}
              </span>
            )}
          </div>
        )
      }
    )
  
    EmailTextField.displayName =
    'EmailInput'