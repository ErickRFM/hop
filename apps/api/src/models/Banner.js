import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: String,
    image: {
      url: String,
      publicId: String,
      alt: String
    },
    ctaLabel: String,
    ctaUrl: String,
    placement: { type: String, enum: ['landing-hero', 'mobile-home', 'admin'], default: 'mobile-home', index: true },
    order: { type: Number, default: 0 },
    startsAt: Date,
    endsAt: Date,
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Banner = mongoose.model('Banner', bannerSchema);
