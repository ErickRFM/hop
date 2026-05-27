import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    pointsCost: { type: Number, required: true, min: 1 },
    type: { type: String, enum: ['coupon', 'gift', 'shipping', 'vip'], required: true },
    payload: {
      couponCode: String,
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      vipDays: Number
    },
    stock: { type: Number, default: 9999 },
    isActive: { type: Boolean, default: true },
    levelRequired: { type: String, enum: ['Velvet', 'Onyx', 'Noir', 'Diamond'], default: 'Velvet' }
  },
  { timestamps: true }
);

export const Reward = mongoose.model('Reward', rewardSchema);
