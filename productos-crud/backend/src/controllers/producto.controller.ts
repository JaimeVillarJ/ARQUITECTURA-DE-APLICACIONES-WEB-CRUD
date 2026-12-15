import type { Request, Response } from 'express';
import { productoService } from '../services/producto.service.js';

/**
 * Controladores HTTP. Express 5 propaga automáticamente los errores de
 * funciones async al middleware errorHandler, no hace falta try/catch.
 */
const getId = (res: Response) => (res.locals.params as { id: number }).id;

export const productoController = {
  async listar(_req: Request, res: Response) {
    const productos = await productoService.listar();
    res.status(200).json(productos);
  },

  async obtener(_req: Request, res: Response) {
    const producto = await productoService.obtenerPorId(getId(res));
    res.status(200).json(producto);
  },

  async crear(req: Request, res: Response) {
    const producto = await productoService.crear(req.body);
    res.status(201).location(`/api/productos/${producto.id}`).json(producto);
  },

  async actualizar(req: Request, res: Response) {
    const producto = await productoService.actualizar(getId(res), req.body);
    res.status(200).json(producto);
  },

  async eliminar(_req: Request, res: Response) {
    await productoService.eliminar(getId(res));
    res.status(204).send();
  },
};
