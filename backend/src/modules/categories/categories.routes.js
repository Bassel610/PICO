import { Router } from 'express';
import { verifyToken, requireAdmin } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { categoriesController } from './categories.controller.js';
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamSchema,
} from './categories.schema.js';

export const categoriesRouter = Router();

categoriesRouter.get('/', asyncHandler(categoriesController.list));
categoriesRouter.get('/:id', validate(categoryIdParamSchema), asyncHandler(categoriesController.getOne));

categoriesRouter.post(
  '/',
  verifyToken,
  requireAdmin,
  validate(createCategorySchema),
  asyncHandler(categoriesController.create)
);
categoriesRouter.put(
  '/:id',
  verifyToken,
  requireAdmin,
  validate(updateCategorySchema),
  asyncHandler(categoriesController.update)
);
categoriesRouter.delete(
  '/:id',
  verifyToken,
  requireAdmin,
  validate(categoryIdParamSchema),
  asyncHandler(categoriesController.remove)
);
