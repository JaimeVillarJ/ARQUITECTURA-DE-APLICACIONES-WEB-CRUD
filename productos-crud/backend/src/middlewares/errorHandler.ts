import type { ErrorRequestHandler, RequestHandler } from 'express';
import { BaseError, ConnectionError, ValidationError as SequelizeValidationError } from 'sequelize';
import { AppError } from '../errors/AppError.js';

/** 404 para rutas que no existen. */
export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    ruta: `${req.method} ${req.originalUrl}`,
  });
};

/** Manejador central de errores: toda respuesta de error tiene el mismo formato. */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // JSON mal formado en el body
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido' });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      ...(err.details ? { detalles: err.details } : {}),
    });
  }

  if (err instanceof SequelizeValidationError) {
    return res.status(400).json({
      error: 'Datos inválidos',
      detalles: err.errors.map((e) => ({ campo: e.path, mensaje: e.message })),
    });
  }

  if (err instanceof ConnectionError) {
    console.error('Error de conexión a la base de datos:', err.message);
    return res.status(503).json({ error: 'Base de datos no disponible' });
  }

  if (err instanceof BaseError) {
    console.error('Error de base de datos:', err.message);
    return res.status(500).json({ error: 'Error al acceder a la base de datos' });
  }

  console.error('Error inesperado:', err);
  return res.status(500).json({ error: 'Error interno del servidor' });
};
