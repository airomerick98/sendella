import type { InputHTMLAttributes } from 'react'
import { forwardRef } from 'react'

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}


export const Input = forwardRef<
  HTMLInputElement,
  InputProps
>(({ label, error, className = '', ...props }, ref) => {
  const baseStyles =
    'h-10 rounded-lg border px-3 outline-none transition-all focus:ring-2 focus:ring-black'

  const errorStyles = error
    ? 'border-red-500'
    : 'border-gray-300'

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}

      <input
        ref={ref}
        className={`
          ${baseStyles}
          ${errorStyles}
          ${className}
        `}
        {...props}
      />

      {error && (
        <span className="text-sm text-red-500">
          {error}
        </span>
      )}
    </div>
  )
})

Input.displayName = 'Input'