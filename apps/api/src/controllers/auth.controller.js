import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { hashToken } from '../utils/tokens.js';
import { env } from '../config/env.js';
import { issueAuthTokens } from '../services/token.service.js';

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    gamification: user.gamification,
    vip: user.vip,
    referralCode: user.referralCode,
    wishlist: user.wishlist
  };
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, referralCode } = req.body;
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'Email is already registered');

  const referredBy = referralCode ? await User.findOne({ referralCode: referralCode.toUpperCase() }) : null;
  const user = await User.create({ name, email, password, referredBy: referredBy?._id });

  user.addPoints(150, 'welcome');
  await user.save();

  if (referredBy) {
    referredBy.addPoints(300, 'referral');
    await referredBy.save();
  }

  const tokens = await issueAuthTokens(user, req);
  res.status(201).json({ success: true, user: publicUser(user), tokens });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password +failedLoginAttempts +lockUntil');
  if (!user) throw new ApiError(401, 'Invalid credentials');
  if (user.isLocked()) throw new ApiError(423, 'Account temporarily locked. Try again later.');
  if (!(await user.comparePassword(password))) {
    user.failedLoginAttempts += 1;
    if (user.failedLoginAttempts >= 5) {
      user.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
      user.failedLoginAttempts = 0;
    }
    await user.save();
    throw new ApiError(401, 'Invalid credentials');
  }
  if (user.status !== 'active') throw new ApiError(403, 'Account is blocked');
  user.failedLoginAttempts = 0;
  user.lockUntil = undefined;

  const today = new Date();
  const last = user.gamification.lastLoginAt;
  if (!last || last.toDateString() !== today.toDateString()) {
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    user.gamification.streak = last && last.toDateString() === yesterday.toDateString() ? user.gamification.streak + 1 : 1;
    user.gamification.bestStreak = Math.max(user.gamification.bestStreak, user.gamification.streak);
    user.gamification.lastLoginAt = today;
    user.addPoints(25 + Math.min(user.gamification.streak * 5, 100), 'daily-login');
  }

  await user.save();

  const tokens = await issueAuthTokens(user, req);
  res.json({ success: true, user: publicUser(user), tokens });
});

export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  let payload;
  try {
    payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
  } catch {
    throw new ApiError(401, 'Invalid refresh token');
  }
  const stored = await RefreshToken.findOne({ tokenHash: hashToken(refreshToken), revokedAt: null });
  if (!stored || stored.user.toString() !== payload.sub) throw new ApiError(401, 'Invalid refresh token');

  stored.revokedAt = new Date();
  await stored.save();

  const user = await User.findById(payload.sub);
  if (!user || user.status !== 'active') throw new ApiError(401, 'Invalid session');
  const tokens = await issueAuthTokens(user, req);
  res.json({ success: true, tokens });
});

export const logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (refreshToken) await RefreshToken.updateOne({ tokenHash: hashToken(refreshToken) }, { revokedAt: new Date() });
  res.json({ success: true });
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).populate('wishlist');
  res.json({ success: true, user: publicUser(user) });
});

export const updateMe = asyncHandler(async (req, res) => {
  const allowed = ['name', 'avatar', 'phone', 'addresses'];
  const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const user = await User.findByIdAndUpdate(req.user.id, update, { new: true, runValidators: true });
  res.json({ success: true, user: publicUser(user) });
});

export const saveFirebaseToken = asyncHandler(async (req, res) => {
  await User.updateOne({ _id: req.user.id }, { $addToSet: { firebaseTokens: req.body.token } });
  res.json({ success: true });
});
