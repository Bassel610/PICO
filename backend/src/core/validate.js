import { ZodError } from 'zod';
import { ValidationError } from './errors.js';

/**
 * Builds a middleware that parses request `body`, `query`, and `params` against
 * provided Zod schemas. On success, replaces the original objects with the
 * parsed (and coerced) values so controllers receive clean, typed input.
 *
 * @param {{ body?: import('zod').ZodTypeAny, query?: import('zod').ZodTypeAny, params?: import('zod').ZodTypeAny }} schemas
 * @returns {import('express').RequestHandler}
 */
export const validate = (schemas) => (req, _res, next) => {
  try {
    if (schemas.body) req.body = schemas.body.parse(req.body);
    if (schemas.query) req.query = schemas.query.parse(req.query);
    if (schemas.params) req.params = schemas.params.parse(req.params);
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return next(new ValidationError('Invalid request', { issues: err.issues }));
    }
    next(err);
  }
};

export default validate;
