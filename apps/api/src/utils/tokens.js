import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { env } from '../config/env.js';

export function signAccessToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_TTL });
}

export function signRefreshToken(user, tokenId) {
  return jwt.sign({ sub: user.id, tid: tokenId }, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_TTL });
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function makeReferralCode(name = 'VIP') {
  const prefix = name.replace(/[^a-z0-9]/gi, '').slice(0, 5).toUpperCase() || 'VIP';
  return `${prefix}${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}
