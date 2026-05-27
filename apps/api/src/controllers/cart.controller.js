import { AbandonedCart } from '../models/AbandonedCart.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const saveAbandonedCart = asyncHandler(async (req, res) => {
  const payload = {
    user: req.user?._id,
    email: req.body.email ?? req.user?.email,
    items: req.body.items,
    subtotal: req.body.subtotal,
    lastTouchedAt: new Date()
  };

  const cart = payload.user
    ? await AbandonedCart.findOneAndUpdate({ user: payload.user, recoveredAt: null }, payload, { upsert: true, new: true })
    : await AbandonedCart.create(payload);

  res.status(202).json({ success: true, cart });
});
