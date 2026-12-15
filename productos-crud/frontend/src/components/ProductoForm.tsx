import { useState, type FormEvent } from 'react'
import { ApiError } from '../api/productos'
import type { Producto, ProductoInput } from '../types/producto'

interface Props {
  productoEditando: Producto | null
  onGuardar: (datos: ProductoInput) => Promise<void>
  onCancelar: () => void
}

const vacio = { nombre: '', descripcion: '', precio: '' }

export function ProductoForm({ productoEditando, onGuardar, onCancelar }: Props) {
  const [form, setForm] = useState(() =>
    productoEditando
      ? {
          nombre: productoEditando.nombre,
          descripcion: productoEditando.descripcion,
          precio: String(productoEditando.precio),
        }
      : { ...vacio },
  )
  const [errores, setErrores] = useState<Record<string, string>>({})
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  const validar = () => {
    const e: Record<string, string> = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio'
    const precio = Number(form.precio)
    if (form.precio.trim() === '' || !Number.isFinite(precio)) e.precio = 'Ingresa un precio válido'
    else if (precio < 0) e.precio = 'El precio no puede ser negativo'
    else if (precio > 9_999_999_999) e.precio = 'El precio es demasiado alto'
    setErrores(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    setErrorGeneral(null)
    if (!validar()) return
    setEnviando(true)
    try {
      await onGuardar({
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
        precio: Number(form.precio),
      })
      setForm(vacio)
    } catch (e) {
      // Errores de validación devueltos por la API se muestran en cada campo
      if (e instanceof ApiError && e.detalles) {
        setErrores(Object.fromEntries(e.detalles.map((d) => [d.campo, d.mensaje])))
      }
      setErrorGeneral(e instanceof Error ? e.message : 'No se pudo guardar el producto')
    } finally {
      setEnviando(false)
    }
  }

  const campo = (name: keyof typeof form) => ({
    id: name,
    name,
    value: form[name],
    onChange: (ev: { target: { value: string } }) =>
      setForm((f) => ({ ...f, [name]: ev.target.value })),
    className: `w-full rounded-lg border bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:ring-2 ${
      errores[name]
        ? 'border-red-400 focus:ring-red-200'
        : 'border-stone-300 focus:border-emerald-600 focus:ring-emerald-100'
    }`,
  })

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <h2 className="text-lg font-semibold text-stone-900">
        {productoEditando ? `Editar producto #${productoEditando.id}` : 'Nuevo producto'}
      </h2>

      <div className="space-y-1">
        <label htmlFor="nombre" className="text-sm font-medium text-stone-700">Nombre</label>
        <input {...campo('nombre')} placeholder="Ej. Café molido 500 g" maxLength={120} />
        {errores.nombre && <p className="text-xs text-red-600">{errores.nombre}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="descripcion" className="text-sm font-medium text-stone-700">Descripción</label>
        <textarea {...campo('descripcion')} rows={3} placeholder="Descripción breve" maxLength={500} />
        {errores.descripcion && <p className="text-xs text-red-600">{errores.descripcion}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="precio" className="text-sm font-medium text-stone-700">Precio (COP)</label>
        <input {...campo('precio')} type="number" min="0" max="9999999999" step="0.01" placeholder="0" />
        {errores.precio && <p className="text-xs text-red-600">{errores.precio}</p>}
      </div>

      {errorGeneral && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errorGeneral}</p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={enviando}
          className="flex-1 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800 disabled:opacity-60"
        >
          {enviando ? 'Guardando…' : productoEditando ? 'Guardar cambios' : 'Crear producto'}
        </button>
        {productoEditando && (
          <button
            type="button"
            onClick={onCancelar}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
