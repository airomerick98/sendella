import { forwardRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
  
  interface PasswordInputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
  }
  
  export const PassworTextField =
    forwardRef<
      HTMLInputElement,
      PasswordInputProps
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
        const [showPassword, setShowPassword] =
          useState(false)
  
        return (
          <div className="flex flex-col gap-1">
            {/* Label */}
            {label && (
              <label className="text-sm font-medium text-gray-700">
                {label}
              </label>
            )}
  
            {/* Input */}
            <div className="relative">
              <input
                ref={ref}
                type={
                  showPassword
                    ? 'text'
                    : 'password'
                }
                className={`
                  w-full rounded-xl border border-gray-300
                  px-4 py-3 pr-12 outline-none transition
                  focus:border-black
                  ${error ? 'border-red-500' : ''}
                  ${className}
                `}
                {...props}
              />
  
              {/* Toggle */}
              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
                  absolute right-3 top-1/2
                  -translate-y-1/2
                  text-sm text-gray-500
                  hover:text-black
                "
              >
                {showPassword
                  ? 'Ocultar'
                  : 'Ver'}
              </button>
            </div>
  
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
  
    PassworTextField.displayName =
    'PasswordInput'