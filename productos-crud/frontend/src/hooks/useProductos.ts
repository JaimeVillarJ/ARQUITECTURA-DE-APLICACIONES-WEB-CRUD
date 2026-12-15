import { useCallback, useEffect, useState } from 'react'
import { productosApi } from '../api/productos'
import type { Producto, ProductoInput } from '../types/producto'

export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const cargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      setProductos(await productosApi.listar())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudieron cargar los productos')
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    let vigente = true
    void productosApi
      .listar()
      .then((resultado) => {
        if (vigente) setProductos(resultado)
      })
      .catch((e: unknown) => {
        if (vigente) {
          setError(e instanceof Error ? e.message : 'No se pudieron cargar los productos')
        }
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })

    return () => {
      vigente = false
    }
  }, [])

  const crear = async (datos: ProductoInput) => {
    const nuevo = await productosApi.crear(datos)
    setProductos((prev) => [...prev, nuevo])
  }

  const actualizar = async (id: number, datos: ProductoInput) => {
    const actualizado = await productosApi.actualizar(id, datos)
    setProductos((prev) => prev.map((p) => (p.id === id ? actualizado : p)))
  }

  const eliminar = async (id: number) => {
    await productosApi.eliminar(id)
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }

  return { productos, cargando, error, recargar: cargar, crear, actualizar, eliminar }
}
