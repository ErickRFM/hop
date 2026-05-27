import { Router } from 'express';
import { requireMinRole, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { upload } from '../config/cloudinary.js';
import {
  dashboard,
  inventory,
  listBanners,
  listCategories,
  listCoupons,
  listMemberships,
  listRewards,
  listUsers,
  saveBanner,
  saveCategory,
  saveCoupon,
  saveMembership,
  saveReward,
  sendNotification,
  updateUser
} from '../controllers/admin.controller.js';
import { deleteProduct, listProducts, updateProduct } from '../controllers/product.controller.js';
import { listOrders, updateOrderStatus } from '../controllers/order.controller.js';
import { uploadImage } from '../controllers/upload.controller.js';
import { bannerSchema, categorySchema, couponSchema, idParamSchema, membershipSchema, notificationSchema, rewardSchema } from '../validations/common.validation.js';
import { productQuerySchema, updateProductSchema } from '../validations/product.validation.js';
import { updateOrderStatusSchema } from '../validations/order.validation.js';

export const adminRoutes = Router();

adminRoutes.use(protect, requireMinRole('support'));

adminRoutes.get('/dashboard', dashboard);
adminRoutes.get('/users', listUsers);
adminRoutes.patch('/users/:id', requireMinRole('superadmin'), validate(idParamSchema), updateUser);

adminRoutes.get('/products', validate(productQuerySchema), listProducts);
adminRoutes.get('/inventory', inventory);
adminRoutes.patch('/products/:id', requireMinRole('admin'), validate(updateProductSchema.merge(idParamSchema)), updateProduct);
adminRoutes.delete('/products/:id', requireMinRole('admin'), validate(idParamSchema), deleteProduct);

adminRoutes.get('/orders', listOrders);
adminRoutes.patch('/orders/:id/status', validate(updateOrderStatusSchema.merge(idParamSchema)), updateOrderStatus);

adminRoutes.get('/categories', listCategories);
adminRoutes.post('/categories', validate(categorySchema), saveCategory);
adminRoutes.patch('/categories/:id', requireMinRole('admin'), validate(categorySchema.partial().merge(idParamSchema)), saveCategory);

adminRoutes.get('/coupons', listCoupons);
adminRoutes.post('/coupons', requireMinRole('admin'), validate(couponSchema), saveCoupon);
adminRoutes.patch('/coupons/:id', requireMinRole('admin'), validate(couponSchema.partial().merge(idParamSchema)), saveCoupon);

adminRoutes.get('/rewards', listRewards);
adminRoutes.post('/rewards', requireMinRole('admin'), validate(rewardSchema), saveReward);
adminRoutes.patch('/rewards/:id', requireMinRole('admin'), validate(rewardSchema.partial().merge(idParamSchema)), saveReward);

adminRoutes.get('/memberships', listMemberships);
adminRoutes.post('/memberships', requireMinRole('admin'), validate(membershipSchema), saveMembership);
adminRoutes.patch('/memberships/:id', requireMinRole('admin'), validate(membershipSchema.partial().merge(idParamSchema)), saveMembership);

adminRoutes.get('/banners', listBanners);
adminRoutes.post('/banners', requireMinRole('admin'), validate(bannerSchema), saveBanner);
adminRoutes.patch('/banners/:id', requireMinRole('admin'), validate(bannerSchema.partial().merge(idParamSchema)), saveBanner);

adminRoutes.post('/notifications', requireMinRole('admin'), validate(notificationSchema), sendNotification);

adminRoutes.post('/uploads/images', requireMinRole('admin'), upload.single('image'), uploadImage);
