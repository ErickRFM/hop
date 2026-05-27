import mongoose from 'mongoose';

const abandonedCartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    email: String,
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: { type: Number, default: 1 }
      }
    ],
    subtotal: { type: Number, default: 0 },
    recoveryCoupon: String,
    recoveredAt: Date,
    lastTouchedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const AbandonedCart = mongoose.model('AbandonedCart', abandonedCartSchema);
