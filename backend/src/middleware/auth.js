import { auth } from '../config/firebase.js';
import { ForbiddenError, UnauthorizedError } from '../core/errors.js';
import { asyncHandler } from '../core/async-handler.js';

const extractToken = (req) => {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
};

/** Requires a valid Firebase ID token. Populates `req.user` (decoded token). */
export const verifyToken = asyncHandler(async (req, _res, next) => {
  const token = extractToken(req);
  if (!token) throw new UnauthorizedError('Missing bearer token');
  try {
    req.user = await auth.verifyIdToken(token);
  } catch {
    throw new UnauthorizedError('Invalid or expired token');
  }
  next();
});

/** Populates `req.user` if a valid token is present; otherwise continues anonymously. */
export const optionalAuth = asyncHandler(async (req, _res, next) => {
  const token = extractToken(req);
  if (!token) return next();
  try {
    req.user = await auth.verifyIdToken(token);
  } catch {
    /* ignore — anonymous request */
  }
  next();
});

/**
 * Requires `req.user.admin` (Firebase custom claim) to be true. The
 * set-admin script sets this claim AND mirrors it onto the user profile doc
 * for client-side UI flags.
 */
export const requireAdmin = (req, _res, next) => {
  if (!req.user?.admin) throw new ForbiddenError('Admin privileges required');
  next();
};
