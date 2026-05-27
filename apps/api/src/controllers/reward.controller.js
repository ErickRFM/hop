import { Reward } from '../models/Reward.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const rank = { Velvet: 1, Onyx: 2, Noir: 3, Diamond: 4 };

export const listRewards = asyncHandler(async (req, res) => {
  const level = req.user?.gamification?.level ?? 'Velvet';
  const items = await Reward.find({ isActive: true, stock: { $gt: 0 } }).sort('pointsCost');
  res.json({
    success: true,
    items: items.map((reward) => ({
      ...reward.toObject(),
      locked: rank[level] < rank[reward.levelRequired]
    }))
  });
});

export const redeemReward = asyncHandler(async (req, res) => {
  const reward = await Reward.findById(req.params.id);
  if (!reward || !reward.isActive) throw new ApiError(404, 'Reward not found');
  if (rank[req.user.gamification.level] < rank[reward.levelRequired]) throw new ApiError(403, 'Level required');
  if (req.user.gamification.points < reward.pointsCost) throw new ApiError(422, 'Not enough points');
  if (reward.stock <= 0) throw new ApiError(409, 'Reward out of stock');

  req.user.gamification.points -= reward.pointsCost;
  reward.stock -= 1;
  await Promise.all([req.user.save(), reward.save()]);
  res.json({ success: true, reward, points: req.user.gamification.points });
});
