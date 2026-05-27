import mongoose from 'mongoose';

const membershipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    tier: { type: String, enum: ['silver', 'black', 'platinum'], required: true, unique: true },
    price: { type: Number, required: true, min: 0 },
    durationDays: { type: Number, default: 30 },
    pointsMultiplier: { type: Number, default: 1.2 },
    benefits: [{ type: String }],
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Membership = mongoose.model('Membership', membershipSchema);
