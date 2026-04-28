/**
 * Wraps an async route handler so any rejection is forwarded to Express's
 * error pipeline. Without this, unhandled rejections in async controllers
 * silently hang the request.
 *
 * @template {import('express').RequestHandler} H
 * @param {H} fn
 * @returns {import('express').RequestHandler}
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
