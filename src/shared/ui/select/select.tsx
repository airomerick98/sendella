import type { SelectHTMLAttributes } from 'react'
import { forwardRef } from 'react'


export interface SelectOption {
  label: string
  value: string
}

export interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: SelectOption[]
}

export const Select = forwardRef<
  HTMLSelectElement,
  SelectProps
>(
  (
    {
      label,
      error,
      options,
      className = '',
      ...props
    },
    ref
  ) => {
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

        <select
          ref={ref}
          className={`
            ${baseStyles}
            ${errorStyles}
            ${className}
          `}
          {...props}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        {error && (
          <span className="text-sm text-red-500">
            {error}
          </span>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'