import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    sku: { type: String, required: true },
    variantSku: String,
    variantName: String,
    image: String,
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    pointsEarned: { type: Number, default: 0 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, unique: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: [orderItemSchema],
    shippingAddress: {
      recipient: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      postalCode: String,
      country: { type: String, default: 'MX' }
    },
    payment: {
      provider: { type: String, default: 'manual' },
      status: { type: String, enum: ['pending', 'paid', 'failed', 'cancelled', 'refunded'], default: 'pending' },
      transactionId: String,
      checkoutUrl: String,
      paidAt: Date
    },
    coupon: {
      code: String,
      discount: { type: Number, default: 0 }
    },
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    shipping: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    pointsEarned: { type: Number, default: 0 },
    pointsAwarded: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['pendiente', 'pagado', 'preparando', 'enviado', 'entregado', 'cancelado', 'reembolsado'],
      default: 'pendiente',
      index: true
    },
    tracking: {
      carrier: String,
      trackingNumber: String,
      url: String,
      events: [
        {
          status: String,
          note: String,
          at: { type: Date, default: Date.now }
        }
      ]
    },
    abandonedCartRecovered: { type: Boolean, default: false },
    inventoryReleased: { type: Boolean, default: false }
  },
  { timestamps: true }
);

orderSchema.pre('validate', function assignOrderNumber(next) {
  if (!this.orderNumber) {
    const stamp = Date.now().toString(36).toUpperCase();
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    this.orderNumber = `HH-${stamp}-${suffix}`;
  }
  next();
});

export const Order = mongoose.model('Order', orderSchema);
