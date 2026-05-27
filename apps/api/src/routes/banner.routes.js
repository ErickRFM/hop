import { Router } from 'express';
import { listPublicBanners } from '../controllers/banner.controller.js';

export const bannerRoutes = Router();

bannerRoutes.get('/', listPublicBanners);
