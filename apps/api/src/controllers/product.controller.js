import { Product } from '../models/Product.js';
import { Review } from '../models/Review.js';
import { Category } from '../models/Category.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { cloudinary, cloudinaryReady } from '../config/cloudinary.js';

function buildProductFilter(query, admin = false) {
  const filter = {};
  if (!admin) filter.status = 'active';
  if (query.status && admin) filter.status = query.status;
  if (query.category) filter.category = query.category;
  if (query.featured !== undefined) filter.isFeatured = query.featured;
  if (query.recommended !== undefined) filter.isRecommended = query.recommended;
  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = query.minPrice;
    if (query.maxPrice) filter.price.$lte = query.maxPrice;
  }
  if (query.tags) filter.tags = { $all: query.tags.split(',').map((tag) => tag.trim()).filter(Boolean) };
  if (query.q) filter.$text = { $search: query.q };
  return filter;
}

export const listProducts = asyncHandler(async (req, res) => {
  const isAdmin = req.user?.role === 'admin';
  const filter = buildProductFilter(req.query, isAdmin);
  const page = req.query.page;
  const limit = req.query.limit;
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Product.find(filter).populate('category').sort(req.query.sort).skip(skip).limit(limit),
    Product.countDocuments(filter)
  ]);

  res.json({ success: true, items, page, pages: Math.ceil(total / limit), total });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, status: 'active' }).populate('category');
  if (!product) throw new ApiError(404, 'Product not found');
  product.viewCount += 1;
  await product.save();
  const reviews = await Review.find({ product: product._id, status: 'approved' }).populate('user', 'name avatar').sort('-createdAt');
  res.json({ success: true, product, reviews });
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const current = await Product.findById(req.params.id);
  if (!current) throw new ApiError(404, 'Product not found');
  if (req.body.images && cloudinaryReady) {
    const nextPublicIds = new Set(req.body.images.map((image) => image.publicId).filter(Boolean));
    const oldPublicIds = current.images.map((image) => image.publicId).filter(Boolean).filter((publicId) => !nextPublicIds.has(publicId));
    await Promise.all(oldPublicIds.map((publicId) => cloudinary.uploader.destroy(publicId).catch(() => null)));
  }
  Object.assign(current, req.body);
  await current.save();
  res.json({ success: true, product: current });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { status: 'archived' }, { new: true });
  if (!product) throw new ApiError(404, 'Product not found');
  res.json({ success: true, product });
});

export const recommendedProducts = asyncHandler(async (_req, res) => {
  const items = await Product.find({ status: 'active', isRecommended: true }).populate('category').sort('-salesCount').limit(12);
  res.json({ success: true, items });
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  const exists = req.user.wishlist.some((item) => item.toString() === product.id);
  const operator = exists ? '$pull' : '$addToSet';
  const user = await req.user.updateOne({ [operator]: { wishlist: product._id } });
  res.json({ success: true, wished: !exists, user });
});

export const createReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  const review = await Review.create({ ...req.body, product: product._id, user: req.user._id });
  const stats = await Review.aggregate([
    { $match: { product: product._id, status: 'approved' } },
    { $group: { _id: '$product', average: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  product.ratingAverage = stats[0]?.average ?? 0;
  product.ratingCount = stats[0]?.count ?? 0;
  await product.save();
  res.status(201).json({ success: true, review });
});

export const listCategoriesForCatalog = asyncHandler(async (_req, res) => {
  const items = await Category.find({ isActive: true }).sort('order name');
  res.json({ success: true, items });
});
