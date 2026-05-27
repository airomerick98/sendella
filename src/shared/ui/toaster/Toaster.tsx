import { useToastStore } from '@/core/store/toastStore'
import type { Toast, ToastType } from '@/core/store/toastStore'

const STYLES: Record<ToastType, { container: string; icon: string }> = {
  success: {
    container: 'border-green-200 bg-green-50 text-green-800',
    icon: '✓',
  },
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    icon: '✕',
  },
  info: {
    container: 'border-blue-200 bg-blue-50 text-blue-800',
    icon: 'i',
  },
}

const ToastItem = ({ toast, onClose }: { toast: Toast; onClose: () => void }) => {
  const { container, icon } = STYLES[toast.type]

  return (
    <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-md ${container} animate-in`}>
      <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current/15 text-xs font-bold">
        {icon}
      </span>

      <p className="flex-1 text-sm leading-snug">{toast.message}</p>

      <button
        type="button"
        onClick={onClose}
        className="mt-px text-current/50 transition hover:text-current"
        aria-label="Cerrar"
      >
        ✕
      </button>
    </div>
  )
}

export const Toaster = () => {
  const toasts = useToastStore((s) => s.toasts)
  const remove = useToastStore((s) => s.remove)

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 flex w-80 flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onClose={() => remove(t.id)} />
      ))}
    </div>
  )
}
