import { Router } from 'express';
import { verifyToken } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { wishlistController } from './wishlist.controller.js';
import { addToWishlistSchema, productIdParamSchema } from './wishlist.schema.js';

export const wishlistRouter = Router();
wishlistRouter.use(verifyToken);

wishlistRouter.get('/', asyncHandler(wishlistController.list));
wishlistRouter.post('/', validate(addToWishlistSchema), asyncHandler(wishlistController.add));
wishlistRouter.delete(
  '/:productId',
  validate(productIdParamSchema),
  asyncHandler(wishlistController.remove)
);
wishlistRouter.delete('/', asyncHandler(wishlistController.clear));
