import { useEffect } from 'react'

export interface ToastData {
  tipo: 'exito' | 'error'
  mensaje: string
}

export function Toast({ toast, onClose }: { toast: ToastData; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [toast, onClose])

  return (
    <div
      role="status"
      className={`fixed bottom-6 right-6 z-50 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${
        toast.tipo === 'exito' ? 'bg-emerald-700' : 'bg-red-600'
      }`}
    >
      {toast.mensaje}
    </div>
  )
}
