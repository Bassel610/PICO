import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

const baseConfig = {
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: { code: 'TOO_MANY_REQUESTS', message: 'Too many requests' } },
};

/** General-purpose limiter applied to the whole API. */
export const apiLimiter = rateLimit({ ...baseConfig, max: env.RATE_LIMIT_MAX });

/** Stricter limiter for sensitive endpoints (auth bootstrap, admin mutations). */
export const strictLimiter = rateLimit({
  ...baseConfig,
  windowMs: 15 * 60 * 1000,
  max: 30,
});
