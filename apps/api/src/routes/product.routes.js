import { Router } from 'express';
import {
  createProduct,
  createReview,
  getProduct,
  listCategoriesForCatalog,
  listProducts,
  recommendedProducts,
  toggleWishlist
} from '../controllers/product.controller.js';
import { validate } from '../middleware/validate.js';
import { productQuerySchema, createProductSchema } from '../validations/product.validation.js';
import { reviewSchema } from '../validations/common.validation.js';
import { protect, requireMinRole } from '../middleware/auth.js';

export const productRoutes = Router();

productRoutes.get('/', validate(productQuerySchema), listProducts);
productRoutes.post('/', protect, requireMinRole('admin'), validate(createProductSchema), createProduct);
productRoutes.get('/recommended', recommendedProducts);
productRoutes.get('/catalog/categories', listCategoriesForCatalog);
productRoutes.get('/:slug', getProduct);
productRoutes.post('/:id/wishlist', protect, toggleWishlist);
productRoutes.post('/:id/reviews', protect, validate(reviewSchema), createReview);
