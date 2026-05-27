import { Router } from 'express';
import { checkout, getOrder, myOrders } from '../controllers/order.controller.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { checkoutSchema } from '../validations/order.validation.js';

export const orderRoutes = Router();

orderRoutes.use(protect);
orderRoutes.post('/checkout', validate(checkoutSchema), checkout);
orderRoutes.get('/mine', myOrders);
orderRoutes.get('/:id', getOrder);
