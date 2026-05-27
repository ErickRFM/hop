import express from 'express';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import morgan from 'morgan';
import { paymentWebhook } from './controllers/payment.controller.js';
import { authRoutes } from './routes/auth.routes.js';
import { productRoutes } from './routes/product.routes.js';
import { orderRoutes } from './routes/order.routes.js';
import { rewardRoutes } from './routes/reward.routes.js';
import { cartRoutes } from './routes/cart.routes.js';
import { bannerRoutes } from './routes/banner.routes.js';
import { adminRoutes } from './routes/admin.routes.js';
import { apiLimiter, corsMiddleware, helmetMiddleware, paymentLimiter, sanitizeMiddleware } from './middleware/security.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { env } from './config/env.js';

export function createApp() {
  const app = express();
  const healthHandler = (_req, res) => {
    res.json({ success: true, service: 'hush-haven-api', at: new Date().toISOString() });
  };

  app.disable('x-powered-by');
  app.use(helmetMiddleware);
  app.use(corsMiddleware);
  app.use(compression());
  app.use(cookieParser());
  app.post('/api/payments/webhooks/:provider(stripe|mercadopago)', paymentLimiter, express.raw({ type: 'application/json' }), paymentWebhook);
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(sanitizeMiddleware);
  app.use(apiLimiter);

  if (env.NODE_ENV !== 'test') app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

  app.get('/health', healthHandler);
  app.get('/api/health', healthHandler);

  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/cart', cartRoutes);
  app.use('/api/rewards', rewardRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/banners', bannerRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
