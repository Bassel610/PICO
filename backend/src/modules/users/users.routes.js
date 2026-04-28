import { Router } from 'express';
import { verifyToken } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { usersController } from './users.controller.js';
import { updateProfileSchema } from './users.schema.js';

export const usersRouter = Router();

usersRouter.use(verifyToken);

usersRouter.get('/profile', asyncHandler(usersController.getMyProfile));
usersRouter.put(
  '/profile',
  validate(updateProfileSchema),
  asyncHandler(usersController.updateMyProfile)
);
