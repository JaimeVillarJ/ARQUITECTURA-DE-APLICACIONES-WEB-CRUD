import { z } from 'zod';

export const crearProductoSchema = z.object({
  nombre: z
    .string({ error: 'El nombre es obligatorio' })
    .trim()
    .min(1, 'El nombre no puede estar vacío')
    .max(120, 'El nombre admite máximo 120 caracteres'),
  descripcion: z
    .string()
    .trim()
    .max(500, 'La descripción admite máximo 500 caracteres')
    .default(''),
  precio: z
    .number({ error: 'El precio debe ser un número' })
    .nonnegative('El precio no puede ser negativo')
    .max(9_999_999_999, 'El precio es demasiado alto'),
});

// En PUT se envía el producto completo; se reutiliza el mismo esquema
export const actualizarProductoSchema = crearProductoSchema;

export const idParamSchema = z.object({
  id: z.coerce
    .number({ error: 'El id debe ser numérico' })
    .int('El id debe ser un entero')
    .positive('El id debe ser positivo'),
});

export type CrearProductoDTO = z.infer<typeof crearProductoSchema>;
export type ActualizarProductoDTO = z.infer<typeof actualizarProductoSchema>;
