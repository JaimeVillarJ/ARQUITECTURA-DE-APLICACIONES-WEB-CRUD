import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';
import { ValidationError } from '../errors/AppError.js';

type Source = 'body' | 'params';

/** Valida req.body o req.params con un esquema Zod antes de llegar al controlador. */
export const validate =
  (schema: ZodType, source: Source = 'body'): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        campo: issue.path.join('.') || source,
        mensaje: issue.message,
      }));
      return next(new ValidationError(details));
    }
    if (source === 'body') {
      req.body = result.data;
    } else {
      res.locals.params = result.data;
    }
    next();
  };
