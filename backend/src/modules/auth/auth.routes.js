import { Router } from 'express';
import { verifyToken } from '../../middleware/auth.js';
import { strictLimiter } from '../../middleware/rate-limit.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { authController } from './auth.controller.js';
import { registerProfileSchema } from './auth.schema.js';

export const authRouter = Router();

authRouter.post(
  '/register-profile',
  strictLimiter,
  verifyToken,
  validate(registerProfileSchema),
  asyncHandler(authController.registerProfile)
);

authRouter.get('/me', verifyToken, asyncHandler(authController.getMe));
