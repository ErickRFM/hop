import { Router } from 'express';
import { saveAbandonedCart } from '../controllers/cart.controller.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { abandonedCartSchema } from '../validations/common.validation.js';

export const cartRoutes = Router();

cartRoutes.post('/abandoned', protect, validate(abandonedCartSchema), saveAbandonedCart);
