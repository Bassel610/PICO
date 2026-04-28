import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';

import { env } from './config/env.js';
import { logger } from './core/logger.js';
import { requestId } from './middleware/request-id.js';
import { apiLimiter } from './middleware/rate-limit.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';

import authModule from './modules/auth/index.js';
import usersModule from './modules/users/index.js';
import productsModule from './modules/products/index.js';
import categoriesModule from './modules/categories/index.js';
import cartModule from './modules/cart/index.js';
import wishlistModule from './modules/wishlist/index.js';
import ordersModule from './modules/orders/index.js';
import siteContentModule from './modules/site-content/index.js';
import adminModule from './modules/admin/index.js';

export const buildApp = () => {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(requestId);
  app.use(pinoHttp({ logger, customProps: (req) => ({ reqId: req.id }) }));
  app.use(cors({ origin: env.corsOrigins, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(apiLimiter);

  app.get('/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));

  app.use('/api/auth', authModule);
  app.use('/api/users', usersModule);
  app.use('/api/products', productsModule);
  app.use('/api/categories', categoriesModule);
  app.use('/api/cart', cartModule);
  app.use('/api/wishlist', wishlistModule);
  app.use('/api/orders', ordersModule);
  app.use('/api/site-content', siteContentModule);
  app.use('/api/admin', adminModule);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export default buildApp;
