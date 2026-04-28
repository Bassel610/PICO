import { Router } from 'express';
import { verifyToken, requireAdmin } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { productsController } from './products.controller.js';
import {
  listQuerySchema,
  searchQuerySchema,
  productIdParamSchema,
  createProductSchema,
  updateProductSchema,
} from './products.schema.js';

export const productsRouter = Router();

// Public reads
productsRouter.get('/', validate(listQuerySchema), asyncHandler(productsController.list));
productsRouter.get('/search', validate(searchQuerySchema), asyncHandler(productsController.search));
productsRouter.get('/filters/meta', asyncHandler(productsController.filtersMeta));
productsRouter.get('/:id', validate(productIdParamSchema), asyncHandler(productsController.getOne));

// Admin writes
productsRouter.post(
  '/',
  verifyToken,
  requireAdmin,
  validate(createProductSchema),
  asyncHandler(productsController.create)
);
productsRouter.put(
  '/:id',
  verifyToken,
  requireAdmin,
  validate(updateProductSchema),
  asyncHandler(productsController.update)
);
productsRouter.delete(
  '/:id',
  verifyToken,
  requireAdmin,
  validate(productIdParamSchema),
  asyncHandler(productsController.remove)
);
