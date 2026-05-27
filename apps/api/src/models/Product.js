import mongoose from 'mongoose';
import { makeSlug } from '../utils/slug.js';

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: String,
    alt: String,
    isPrimary: { type: Boolean, default: false }
  },
  { _id: false }
);

const variantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, uppercase: true, trim: true },
    price: { type: Number, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    lowStockThreshold: { type: Number, default: 3, min: 0 },
    attributes: {
      color: String,
      size: String,
      material: String
    },
    isActive: { type: Boolean, default: true }
  },
  { _id: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    subtitle: String,
    description: { type: String, required: true },
    discreetDescription: String,
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, min: 0 },
    cost: { type: Number, min: 0, select: false },
    currency: { type: String, default: 'MXN' },
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true },
    stock: { type: Number, default: 0, min: 0 },
    lowStockThreshold: { type: Number, default: 5 },
    trackInventory: { type: Boolean, default: true },
    variants: [variantSchema],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    tags: [{ type: String, index: true }],
    attributes: {
      color: String,
      material: String,
      size: String,
      intensity: String,
      waterproof: Boolean,
      rechargeable: Boolean
    },
    images: [imageSchema],
    ratingAverage: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
    salesCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    pointsMultiplier: { type: Number, default: 1 },
    isFeatured: { type: Boolean, default: false },
    isRecommended: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'active', 'archived'], default: 'draft', index: true }
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ 'variants.sku': 1 });

productSchema.pre('validate', function ensureSlug(next) {
  if (!this.slug && this.name) this.slug = makeSlug(this.name);
  next();
});

export const Product = mongoose.model('Product', productSchema);
