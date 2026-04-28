import { Router } from 'express';
import { verifyToken } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { ordersController } from './orders.controller.js';
import {
  createOrderSchema,
  orderIdParamSchema,
  cancelOrderSchema,
} from './orders.schema.js';

export const ordersRouter = Router();
ordersRouter.use(verifyToken);

ordersRouter.get('/', asyncHandler(ordersController.listMine));
ordersRouter.get('/:id', validate(orderIdParamSchema), asyncHandler(ordersController.getOne));
ordersRouter.post('/', validate(createOrderSchema), asyncHandler(ordersController.create));
ordersRouter.post('/:id/cancel', validate(cancelOrderSchema), asyncHandler(ordersController.cancel));
