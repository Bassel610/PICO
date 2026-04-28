import { AppError } from '../core/errors.js';
import { logger } from '../core/logger.js';
import { env } from '../config/env.js';

/** 404 fallthrough — registered after all routes. */
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: `Route ${req.method} ${req.originalUrl} not found` },
  });
};

/**
 * Central error handler. Maps {@link AppError} subclasses to their declared
 * status/code; everything else becomes 500 with no leaked internals.
 *
 * The `_next` parameter is required for Express to recognise this as an error
 * handler (it inspects `fn.length === 4`).
 */
export const errorHandler = (err, req, res, _next) => {
  const isApp = err instanceof AppError;
  const status = isApp ? err.status : 500;
  const code = isApp ? err.code : 'INTERNAL_ERROR';
  const message = isApp ? err.message : 'Internal server error';

  const log = logger.child({ reqId: req.id, status, code, path: req.originalUrl });
  if (status >= 500) log.error({ err }, message);
  else log.warn({ err: { message: err.message } }, message);

  const body = { error: { code, message } };
  if (isApp && err.details) body.error.details = err.details;
  if (!env.isProd && status >= 500) body.error.stack = err.stack;

  res.status(status).json(body);
};
