import { Router } from 'express';
import { firebaseTokenSchema, loginSchema, refreshSchema, registerSchema } from '../validations/auth.validation.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
import { authLimiter } from '../middleware/security.js';
import { login, logout, me, refresh, register, saveFirebaseToken, updateMe } from '../controllers/auth.controller.js';

export const authRoutes = Router();

authRoutes.post('/register', authLimiter, validate(registerSchema), register);
authRoutes.post('/login', authLimiter, validate(loginSchema), login);
authRoutes.post('/refresh', validate(refreshSchema), refresh);
authRoutes.post('/logout', logout);
authRoutes.get('/me', protect, me);
authRoutes.patch('/me', protect, updateMe);
authRoutes.post('/firebase-token', protect, validate(firebaseTokenSchema), saveFirebaseToken);
