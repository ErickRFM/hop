import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    provider: { type: String, enum: ['stripe', 'mercadopago', 'manual'], required: true, index: true },
    providerPaymentId: { type: String, index: true },
    providerReference: String,
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'MXN' },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'cancelled', 'refunded'], default: 'pending', index: true },
    rawEventId: String,
    metadata: { type: Map, of: String },
    processedAt: Date
  },
  { timestamps: true }
);

transactionSchema.index({ provider: 1, providerPaymentId: 1 });

export const Transaction = mongoose.model('Transaction', transactionSchema);
