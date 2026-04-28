import { Router } from 'express';
import { verifyToken } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { cartController } from './cart.controller.js';
import {
  addToCartSchema,
  updateQuantitySchema,
  productIdParamSchema,
} from './cart.schema.js';

export const cartRouter = Router();

cartRouter.use(verifyToken);

cartRouter.get('/', asyncHandler(cartController.list));
cartRouter.post('/', validate(addToCartSchema), asyncHandler(cartController.add));
cartRouter.put(
  '/:productId',
  validate(updateQuantitySchema),
  asyncHandler(cartController.updateQuantity)
);
cartRouter.delete(
  '/:productId',
  validate(productIdParamSchema),
  asyncHandler(cartController.remove)
);
cartRouter.delete('/', asyncHandler(cartController.clear));
