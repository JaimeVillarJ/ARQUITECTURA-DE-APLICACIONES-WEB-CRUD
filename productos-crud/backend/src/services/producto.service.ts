import { Producto } from '../models/producto.model.js';
import { NotFoundError } from '../errors/AppError.js';
import type { ActualizarProductoDTO, CrearProductoDTO } from '../validators/producto.validator.js';

/** Lógica de negocio: el controlador nunca habla directamente con el ORM. */
export const productoService = {
  async listar() {
    return Producto.findAll({ order: [['id', 'ASC']] });
  },

  async obtenerPorId(id: number) {
    const producto = await Producto.findByPk(id);
    if (!producto) throw new NotFoundError(`No existe un producto con id ${id}`);
    return producto;
  },

  async crear(datos: CrearProductoDTO) {
    return Producto.create(datos);
  },

  async actualizar(id: number, datos: ActualizarProductoDTO) {
    const producto = await this.obtenerPorId(id);
    return producto.update(datos);
  },

  async eliminar(id: number) {
    const producto = await this.obtenerPorId(id);
    await producto.destroy();
  },
};
