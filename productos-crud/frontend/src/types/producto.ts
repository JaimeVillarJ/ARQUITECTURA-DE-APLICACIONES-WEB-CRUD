export interface Producto {
  id: number
  nombre: string
  descripcion: string
  precio: number
  createdAt: string
  updatedAt: string
}

export type ProductoInput = Pick<Producto, 'nombre' | 'descripcion' | 'precio'>

export interface ApiErrorBody {
  error: string
  detalles?: { campo: string; mensaje: string }[]
}
