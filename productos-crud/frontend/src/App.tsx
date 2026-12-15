import { useCallback, useMemo, useState } from 'react'
import { ProductoForm } from './components/ProductoForm'
import { ProductoTable } from './components/ProductoTable'
import { ConfirmDialog } from './components/ConfirmDialog'
import { Toast, type ToastData } from './components/Toast'
import { useProductos } from './hooks/useProductos'
import type { Producto, ProductoInput } from './types/producto'
import { formatoCOP } from './utils'

export default function App() {
  const { productos, cargando, error, recargar, crear, actualizar, eliminar } = useProductos()
  const [editando, setEditando] = useState<Producto | null>(null)
  const [porEliminar, setPorEliminar] = useState<Producto | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [toast, setToast] = useState<ToastData | null>(null)
  const cerrarToast = useCallback(() => setToast(null), [])

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    if (!q) return productos
    return productos.filter(
      (p) => p.nombre.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q),
    )
  }, [productos, busqueda])

  const total = productos.reduce((acc, p) => acc + p.precio, 0)

  const guardar = async (datos: ProductoInput) => {
    if (editando) {
      await actualizar(editando.id, datos)
      setToast({ tipo: 'exito', mensaje: 'Producto actualizado' })
      setEditando(null)
    } else {
      await crear(datos)
      setToast({ tipo: 'exito', mensaje: 'Producto creado' })
    }
  }

  const confirmarEliminar = async () => {
    if (!porEliminar) return
    try {
      await eliminar(porEliminar.id)
      if (editando?.id === porEliminar.id) setEditando(null)
      setToast({ tipo: 'exito', mensaje: 'Producto eliminado' })
    } catch (e) {
      setToast({
        tipo: 'error',
        mensaje: e instanceof Error ? e.message : 'No se pudo eliminar el producto',
      })
    } finally {
      setPorEliminar(null)
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-xl font-semibold text-stone-900">Gestión de Productos</h1>
            <p className="text-sm text-stone-500">React · Express · Sequelize · Supabase</p>
          </div>
          <div className="hidden gap-6 text-right sm:flex">
            <div>
              <p className="text-xs uppercase tracking-wide text-stone-500">Productos</p>
              <p className="text-lg font-semibold tabular-nums text-stone-900">{productos.length}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-stone-500">Valor total</p>
              <p className="text-lg font-semibold tabular-nums text-stone-900">{formatoCOP.format(total)}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[340px_1fr]">
        <aside className="h-fit rounded-xl border border-stone-200 bg-white p-6 lg:sticky lg:top-6">
          <ProductoForm
            key={editando?.id ?? 'nuevo'}
            productoEditando={editando}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
          />
        </aside>

        <section className="space-y-4">
          <div className="flex gap-2">
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre o descripción…"
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />
            <button
              onClick={recargar}
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Recargar
            </button>
          </div>

          {cargando ? (
            <div className="rounded-xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
              Cargando productos…
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              {error}
            </div>
          ) : (
            <ProductoTable
              productos={filtrados}
              mensajeVacio={
                productos.length === 0
                  ? 'Aún no hay productos. Crea el primero con el formulario.'
                  : 'No se encontraron productos para esa búsqueda.'
              }
              editandoId={editando?.id ?? null}
              onEditar={setEditando}
              onEliminar={setPorEliminar}
            />
          )}
        </section>
      </main>

      {porEliminar && (
        <ConfirmDialog
          titulo="Eliminar producto"
          mensaje={`¿Seguro que quieres eliminar "${porEliminar.nombre}"? Esta acción no se puede deshacer.`}
          onConfirmar={confirmarEliminar}
          onCancelar={() => setPorEliminar(null)}
        />
      )}
      {toast && <Toast toast={toast} onClose={cerrarToast} />}
    </div>
  )
}
