import ms from 'ms';
import { RefreshToken } from '../models/RefreshToken.js';
import { signAccessToken, signRefreshToken, hashToken } from '../utils/tokens.js';
import { env } from '../config/env.js';

export async function issueAuthTokens(user, req) {
  const accessToken = signAccessToken(user);
  const tokenId = cryptoRandomId();
  const refreshToken = signRefreshToken(user, tokenId);
  const ttlMs = ms(env.JWT_REFRESH_TTL) || 30 * 24 * 60 * 60 * 1000;

  await RefreshToken.create({
    user: user._id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + ttlMs),
    userAgent: req.get('user-agent'),
    ip: req.ip
  });

  return { accessToken, refreshToken };
}

export function cryptoRandomId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
