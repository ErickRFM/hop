import mongoose from 'mongoose';
import { makeSlug } from '../utils/slug.js';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    description: String,
    image: String,
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

categorySchema.pre('validate', function ensureSlug(next) {
  if (!this.slug && this.name) this.slug = makeSlug(this.name);
  next();
});

export const Category = mongoose.model('Category', categorySchema);
