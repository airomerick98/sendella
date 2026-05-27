import type { ReactNode } from 'react'

interface Props {
  title?: string
  children: ReactNode
}

export const AuthLayout = ({ title, children }: Props) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md">
        {title && (
          <h1 className="mb-6 text-2xl font-bold text-gray-900">{title}</h1>
        )}
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  )
}