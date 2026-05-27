import { Router } from 'express';
import { paymentWebhook } from '../controllers/payment.controller.js';
import { paymentLimiter } from '../middleware/security.js';

export const paymentRoutes = Router();

paymentRoutes.post('/webhooks/:provider(stripe|mercadopago)', paymentLimiter, paymentWebhook);
