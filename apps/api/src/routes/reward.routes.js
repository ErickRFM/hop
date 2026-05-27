import { Router } from 'express';
import { listRewards, redeemReward } from '../controllers/reward.controller.js';
import { protect } from '../middleware/auth.js';

export const rewardRoutes = Router();

rewardRoutes.use(protect);
rewardRoutes.get('/', listRewards);
rewardRoutes.post('/:id/redeem', redeemReward);
