import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import validator from 'validator';
import { makeReferralCode } from '../utils/tokens.js';

const addressSchema = new mongoose.Schema(
  {
    label: { type: String, default: 'Casa' },
    recipient: { type: String, required: true },
    phone: { type: String, required: true },
    line1: { type: String, required: true },
    line2: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, default: 'MX' },
    isDefault: { type: Boolean, default: false }
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, 'Invalid email']
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ['superadmin', 'admin', 'support', 'user'], default: 'user', index: true },
    status: { type: String, enum: ['active', 'blocked'], default: 'active' },
    failedLoginAttempts: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, select: false },
    avatar: String,
    phone: String,
    addresses: [addressSchema],
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    firebaseTokens: [{ type: String }],
    gamification: {
      points: { type: Number, default: 0 },
      lifetimePoints: { type: Number, default: 0 },
      level: { type: String, enum: ['Velvet', 'Onyx', 'Noir', 'Diamond'], default: 'Velvet' },
      streak: { type: Number, default: 0 },
      bestStreak: { type: Number, default: 0 },
      lastLoginAt: Date,
      badges: [{ type: String }]
    },
    vip: {
      active: { type: Boolean, default: false },
      tier: { type: String, enum: ['none', 'silver', 'black', 'platinum'], default: 'none' },
      expiresAt: Date
    },
    referralCode: { type: String, unique: true, index: true },
    referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

userSchema.pre('validate', function assignReferral(next) {
  if (!this.referralCode) this.referralCode = makeReferralCode(this.name);
  next();
});

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.isLocked = function isLocked() {
  return Boolean(this.lockUntil && this.lockUntil > new Date());
};

userSchema.methods.addPoints = function addPoints(points, reason = 'activity') {
  this.gamification.points += points;
  this.gamification.lifetimePoints += points;
  if (!this.gamification.badges.includes(reason)) this.gamification.badges.push(reason);

  const total = this.gamification.lifetimePoints;
  if (total >= 12000) this.gamification.level = 'Diamond';
  else if (total >= 6000) this.gamification.level = 'Noir';
  else if (total >= 1800) this.gamification.level = 'Onyx';
  else this.gamification.level = 'Velvet';
};

export const User = mongoose.model('User', userSchema);
