import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';
import { User } from '../models/User.js';

const roleRank = {
  user: 1,
  support: 2,
  admin: 3,
  superadmin: 4
};

export async function protect(req, _res, next) {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new ApiError(401, 'Authentication required');

    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
    const user = await User.findById(payload.sub).select('+role +status');
    if (!user || user.status !== 'active') throw new ApiError(401, 'Invalid session');

    req.user = user;
    next();
  } catch (error) {
    next(['JsonWebTokenError', 'TokenExpiredError'].includes(error.name) ? new ApiError(401, 'Invalid token') : error);
  }
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) return next(new ApiError(403, 'Insufficient permissions'));
    next();
  };
}

export function requireMinRole(role) {
  return (req, _res, next) => {
    if (!req.user || roleRank[req.user.role] < roleRank[role]) return next(new ApiError(403, 'Insufficient permissions'));
    next();
  };
}
