import { Router } from 'express';
import { verifyToken, requireAdmin } from '../../middleware/auth.js';
import { strictLimiter } from '../../middleware/rate-limit.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { adminController } from './admin.controller.js';
import {
  overviewQuerySchema,
  analyticsQuerySchema,
  listUsersQuerySchema,
  updateUserBodySchema,
  listOrdersQuerySchema,
  updateOrderBodySchema,
} from './admin.schema.js';

export const adminRouter = Router();

// Every admin route is double-gated: token + admin claim, plus a stricter
// rate limit for mutations.
adminRouter.use(verifyToken, requireAdmin);

adminRouter.get('/overview', validate(overviewQuerySchema), asyncHandler(adminController.overview));
adminRouter.get('/analytics', validate(analyticsQuerySchema), asyncHandler(adminController.analytics));

adminRouter.get('/users', validate(listUsersQuerySchema), asyncHandler(adminController.listUsers));
adminRouter.patch(
  '/users/:uid',
  strictLimiter,
  validate(updateUserBodySchema),
  asyncHandler(adminController.updateUser)
);

adminRouter.get('/orders', validate(listOrdersQuerySchema), asyncHandler(adminController.listOrders));
adminRouter.patch(
  '/orders/:id',
  strictLimiter,
  validate(updateOrderBodySchema),
  asyncHandler(adminController.updateOrder)
);
