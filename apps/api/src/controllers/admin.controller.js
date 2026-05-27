import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { Coupon } from '../models/Coupon.js';
import { Reward } from '../models/Reward.js';
import { Category } from '../models/Category.js';
import { Banner } from '../models/Banner.js';
import { Membership } from '../models/Membership.js';
import { Transaction } from '../models/Transaction.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendPushToAudience, sendPushToUser } from '../services/notification.service.js';

export const dashboard = asyncHandler(async (_req, res) => {
  const [users, products, orders, revenueAgg, lowStock, latestOrders, transactions] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Product.countDocuments({ status: 'active' }),
    Order.countDocuments(),
    Order.aggregate([{ $match: { status: { $nin: ['cancelado', 'reembolsado'] } } }, { $group: { _id: null, revenue: { $sum: '$total' } } }]),
    Product.find({ status: 'active', $or: [{ stock: { $lte: 5 } }, { 'variants.stock': { $lte: 3 } }] }).select('name sku stock variants').limit(12),
    Order.find().populate('user', 'name email').sort('-createdAt').limit(8),
    Transaction.find().sort('-createdAt').limit(8)
  ]);

  const revenueByDay = await Order.aggregate([
    { $match: { createdAt: { $gte: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14) } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        revenue: { $sum: '$total' },
        orders: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json({
    success: true,
    stats: {
      users,
      products,
      orders,
      revenue: revenueAgg[0]?.revenue ?? 0,
      conversion: orders ? Number(((orders / Math.max(users, 1)) * 100).toFixed(1)) : 0
    },
    revenueByDay,
    lowStock,
    latestOrders,
    transactions
  });
});

export const listUsers = asyncHandler(async (_req, res) => {
  const items = await User.find().select('-password').sort('-createdAt').limit(300);
  res.json({ success: true, items });
});

export const updateUser = asyncHandler(async (req, res) => {
  const allowed = ['role', 'status', 'vip'];
  const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }).select('-password');
  res.json({ success: true, user });
});

export const listCoupons = asyncHandler(async (_req, res) => {
  const items = await Coupon.find().sort('-createdAt');
  res.json({ success: true, items });
});

export const saveCoupon = asyncHandler(async (req, res) => {
  const coupon = req.params.id
    ? await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    : await Coupon.create(req.body);
  res.status(req.params.id ? 200 : 201).json({ success: true, coupon });
});

export const listRewards = asyncHandler(async (_req, res) => {
  const items = await Reward.find().sort('pointsCost');
  res.json({ success: true, items });
});

export const saveReward = asyncHandler(async (req, res) => {
  const reward = req.params.id
    ? await Reward.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    : await Reward.create(req.body);
  res.status(req.params.id ? 200 : 201).json({ success: true, reward });
});

export const listCategories = asyncHandler(async (_req, res) => {
  const items = await Category.find().sort('order name');
  res.json({ success: true, items });
});

export const saveCategory = asyncHandler(async (req, res) => {
  const category = req.params.id
    ? await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    : await Category.create(req.body);
  res.status(req.params.id ? 200 : 201).json({ success: true, category });
});

export const listBanners = asyncHandler(async (_req, res) => {
  const items = await Banner.find().sort('placement order');
  res.json({ success: true, items });
});

export const saveBanner = asyncHandler(async (req, res) => {
  const banner = req.params.id
    ? await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    : await Banner.create(req.body);
  res.status(req.params.id ? 200 : 201).json({ success: true, banner });
});

export const listMemberships = asyncHandler(async (_req, res) => {
  const items = await Membership.find().sort('price');
  res.json({ success: true, items });
});

export const saveMembership = asyncHandler(async (req, res) => {
  const membership = req.params.id
    ? await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    : await Membership.create(req.body);
  res.status(req.params.id ? 200 : 201).json({ success: true, membership });
});

export const inventory = asyncHandler(async (_req, res) => {
  const items = await Product.find({ status: { $ne: 'archived' } })
    .select('name sku stock lowStockThreshold variants status')
    .sort('stock name')
    .limit(300);
  res.json({ success: true, items });
});

export const sendNotification = asyncHandler(async (req, res) => {
  const result = req.body.userId
    ? await sendPushToUser(req.body.userId, { title: req.body.title, body: req.body.body, data: req.body.data })
    : await sendPushToAudience({ role: req.body.role, title: req.body.title, body: req.body.body, data: req.body.data });
  res.status(202).json({ success: true, result });
});
