import { Router } from 'express';
import { productoController } from '../controllers/producto.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  actualizarProductoSchema,
  crearProductoSchema,
  idParamSchema,
} from '../validators/producto.validator.js';

const router = Router();

router.get('/', productoController.listar);
router.get('/:id', validate(idParamSchema, 'params'), productoController.obtener);
router.post('/', validate(crearProductoSchema), productoController.crear);
router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(actualizarProductoSchema),
  productoController.actualizar,
);
router.delete('/:id', validate(idParamSchema, 'params'), productoController.eliminar);

export default router;
