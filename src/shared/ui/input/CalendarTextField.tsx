import {
    forwardRef,
    useState,
  } from 'react'
  
  import { DayPicker } from 'react-day-picker'
  import { format } from 'date-fns'
  
  import 'react-day-picker/dist/style.css'
  
  interface CalendarInputProps {
    label?: string
    error?: string
    value?: Date
    onChange?: (date?: Date) => void
  }
  
  export const CalendarTextField =
    forwardRef<
      HTMLInputElement,
      CalendarInputProps
    >(
      (
        {
          label,
          error,
          value,
          onChange,
        },
      ) => {
        const [open, setOpen] =
          useState(false)
  
        return (
          <div className="relative flex flex-col gap-1">
            {/* Label */}
            {label && (
              <label className="text-sm font-medium text-gray-700">
                {label}
              </label>
            )}
  
            {/* Input */}
            <button
              type="button"
              onClick={() =>
                setOpen(!open)
              }
              className={`
                w-full rounded-xl border
                px-4 py-3 text-left
                transition
                bg-white
                ${
                  error
                    ? 'border-red-500'
                    : 'border-gray-300'
                }
              `}
            >
              {value
                ? format(
                    value,
                    'dd/MM/yyyy'
                  )
                : 'Selecciona una fecha'}
            </button>
  
            {/* Calendar */}
            {open && (
              <div
                className="
                  absolute top-full z-50 mt-2
                  rounded-xl border bg-white p-3
                  shadow-xl
                "
              >
                <DayPicker
                  mode="single"
                  selected={value}
                  onSelect={(date) => {
                    onChange?.(date)
                    setOpen(false)
                  }}
                />
              </div>
            )}
  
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
  
  CalendarTextField.displayName =
    'CalendarTextField'