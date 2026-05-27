import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    description: String,
    type: { type: String, enum: ['percentage', 'fixed', 'free_shipping'], required: true },
    value: { type: Number, required: true, min: 0 },
    minSubtotal: { type: Number, default: 0 },
    maxDiscount: Number,
    startsAt: Date,
    expiresAt: Date,
    usageLimit: Number,
    usedCount: { type: Number, default: 0 },
    autoApply: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

couponSchema.methods.isUsable = function isUsable(subtotal = 0) {
  const now = new Date();
  return (
    this.isActive &&
    subtotal >= this.minSubtotal &&
    (!this.startsAt || this.startsAt <= now) &&
    (!this.expiresAt || this.expiresAt >= now) &&
    (!this.usageLimit || this.usedCount < this.usageLimit)
  );
};

export const Coupon = mongoose.model('Coupon', couponSchema);
