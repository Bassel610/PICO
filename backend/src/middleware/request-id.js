import { randomUUID } from 'node:crypto';

/** Attaches a request id (from X-Request-Id header or generated) for log correlation. */
export const requestId = (req, res, next) => {
  const incoming = req.headers['x-request-id'];
  const id = typeof incoming === 'string' && incoming.length <= 128 ? incoming : randomUUID();
  req.id = id;
  res.setHeader('X-Request-Id', id);
  next();
};

export default requestId;
