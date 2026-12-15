import type { ApiErrorBody, Producto, ProductoInput } from '../types/producto'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

export class ApiError extends Error {
  status: number
  detalles: ApiErrorBody['detalles']

  constructor(status: number, body: ApiErrorBody) {
    super(body.error)
    this.status = status
    this.detalles = body.detalles
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new ApiError(0, { error: 'No se pudo conectar con la API. ¿Está encendido el backend?' })
  }

  if (res.status === 204) return undefined as T

  const data = await res.json().catch(() => ({ error: 'Respuesta inválida del servidor' }))
  if (!res.ok) throw new ApiError(res.status, data as ApiErrorBody)
  return data as T
}

export const productosApi = {
  listar: () => request<Producto[]>('/productos'),
  obtener: (id: number) => request<Producto>(`/productos/${id}`),
  crear: (datos: ProductoInput) =>
    request<Producto>('/productos', { method: 'POST', body: JSON.stringify(datos) }),
  actualizar: (id: number, datos: ProductoInput) =>
    request<Producto>(`/productos/${id}`, { method: 'PUT', body: JSON.stringify(datos) }),
  eliminar: (id: number) => request<void>(`/productos/${id}`, { method: 'DELETE' }),
}
