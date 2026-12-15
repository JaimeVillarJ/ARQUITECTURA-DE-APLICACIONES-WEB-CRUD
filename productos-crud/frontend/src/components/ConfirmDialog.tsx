interface Props {
  titulo: string
  mensaje: string
  onConfirmar: () => void
  onCancelar: () => void
}

export function ConfirmDialog({ titulo, mensaje, onConfirmar, onCancelar }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" onClick={onCancelar}>
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-base font-semibold text-stone-900">{titulo}</h3>
        <p className="mt-2 text-sm text-stone-600">{mensaje}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onCancelar}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirmar}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}
