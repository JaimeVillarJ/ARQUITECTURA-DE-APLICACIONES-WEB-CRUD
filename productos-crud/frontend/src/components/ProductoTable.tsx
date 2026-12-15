import type { Producto } from '../types/producto'
import { formatoCOP } from '../utils'

interface Props {
  productos: Producto[]
  mensajeVacio: string
  editandoId: number | null
  onEditar: (p: Producto) => void
  onEliminar: (p: Producto) => void
}

export function ProductoTable({ productos, mensajeVacio, editandoId, onEditar, onEliminar }: Props) {
  if (productos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500">
        {mensajeVacio}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
          <tr>
            <th className="px-4 py-3 font-medium">ID</th>
            <th className="px-4 py-3 font-medium">Nombre</th>
            <th className="px-4 py-3 font-medium">Descripción</th>
            <th className="px-4 py-3 text-right font-medium">Precio</th>
            <th className="px-4 py-3 text-right font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {productos.map((p) => (
            <tr key={p.id} className={editandoId === p.id ? 'bg-emerald-50' : 'hover:bg-stone-50'}>
              <td className="px-4 py-3 tabular-nums text-stone-500">{p.id}</td>
              <td className="px-4 py-3 font-medium text-stone-900">{p.nombre}</td>
              <td className="max-w-xs truncate px-4 py-3 text-stone-600" title={p.descripcion}>
                {p.descripcion || <span className="text-stone-400">—</span>}
              </td>
              <td className="px-4 py-3 text-right tabular-nums text-stone-900">
                {formatoCOP.format(p.precio)}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEditar(p)}
                    className="rounded-md px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onEliminar(p)}
                    className="rounded-md px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
