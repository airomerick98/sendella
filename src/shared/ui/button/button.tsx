import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'danger'

export type ButtonSize =
  | 'sm'
  | 'md'
  | 'lg'

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  fullWidth?: boolean
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) => {
  const baseStyles =
    'rounded-lg font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none'

  const variantStyles = {
    primary:
      'bg-black text-white hover:opacity-90',

    secondary:
      'bg-gray-200 text-black hover:bg-gray-300',

    outline:
      'border border-gray-300 bg-white hover:bg-gray-100',

    danger:
      'bg-red-500 text-white hover:bg-red-600',
  }

  const sizeStyles = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4',
    lg: 'h-12 px-6 text-lg',
  }

  return (
    <button
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}