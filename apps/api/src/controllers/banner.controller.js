import { Banner } from '../models/Banner.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listPublicBanners = asyncHandler(async (req, res) => {
  const now = new Date();
  const items = await Banner.find({
    isActive: true,
    placement: req.query.placement ?? 'mobile-home',
    $and: [
      { $or: [{ startsAt: { $exists: false } }, { startsAt: { $lte: now } }] },
      { $or: [{ endsAt: { $exists: false } }, { endsAt: { $gte: now } }] }
    ]
  }).sort('order createdAt');
  res.json({ success: true, items });
});
