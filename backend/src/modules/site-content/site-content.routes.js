import { Router } from 'express';
import { verifyToken, requireAdmin } from '../../middleware/auth.js';
import { asyncHandler } from '../../core/async-handler.js';
import { validate } from '../../core/validate.js';
import { siteContentController } from './site-content.controller.js';
import { slugParamSchema, upsertContentSchema } from './site-content.schema.js';

export const siteContentRouter = Router();

siteContentRouter.get('/', asyncHandler(siteContentController.list));
siteContentRouter.get('/:slug', validate(slugParamSchema), asyncHandler(siteContentController.get));
siteContentRouter.put(
  '/:slug',
  verifyToken,
  requireAdmin,
  validate(upsertContentSchema),
  asyncHandler(siteContentController.upsert)
);
