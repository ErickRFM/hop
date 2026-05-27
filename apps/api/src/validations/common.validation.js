import { z } from 'zod';

export const idParamSchema = z.object({
  params: z.object({
    id: z.string().min(10)
  })
});

export const categorySchema = z.object({
  body: z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    image: z.string().url().optional(),
    parent: z.string().optional(),
    order: z.coerce.number().default(0),
    isActive: z.boolean().default(true)
  })
});

export const couponSchema = z.object({
  body: z.object({
    code: z.string().min(3),
    description: z.string().optional(),
    type: z.enum(['percentage', 'fixed', 'free_shipping']),
    value: z.coerce.number().min(0),
    minSubtotal: z.coerce.number().min(0).default(0),
    maxDiscount: z.coerce.number().min(0).optional(),
    startsAt: z.coerce.date().optional(),
    expiresAt: z.coerce.date().optional(),
    usageLimit: z.coerce.number().int().min(1).optional(),
    autoApply: z.boolean().default(false),
    isActive: z.boolean().default(true)
  })
});

export const rewardSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    description: z.string().min(8),
    pointsCost: z.coerce.number().int().min(1),
    type: z.enum(['coupon', 'gift', 'shipping', 'vip']),
    payload: z.record(z.any()).default({}),
    stock: z.coerce.number().int().min(0).default(9999),
    isActive: z.boolean().default(true),
    levelRequired: z.enum(['Velvet', 'Onyx', 'Noir', 'Diamond']).default('Velvet')
  })
});

export const reviewSchema = z.object({
  body: z.object({
    rating: z.coerce.number().int().min(1).max(5),
    title: z.string().min(2),
    comment: z.string().min(8)
  })
});

export const bannerSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    subtitle: z.string().optional(),
    image: z
      .object({
        url: z.string().url().optional(),
        publicId: z.string().optional(),
        alt: z.string().optional()
      })
      .optional(),
    ctaLabel: z.string().optional(),
    ctaUrl: z.string().url().optional(),
    placement: z.enum(['landing-hero', 'mobile-home', 'admin']).default('mobile-home'),
    order: z.coerce.number().default(0),
    startsAt: z.coerce.date().optional(),
    endsAt: z.coerce.date().optional(),
    isActive: z.boolean().default(true)
  })
});

export const membershipSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    tier: z.enum(['silver', 'black', 'platinum']),
    price: z.coerce.number().min(0),
    durationDays: z.coerce.number().int().min(1).default(30),
    pointsMultiplier: z.coerce.number().min(1).default(1.2),
    benefits: z.array(z.string()).default([]),
    isActive: z.boolean().default(true)
  })
});

export const notificationSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    body: z.string().min(2),
    userId: z.string().optional(),
    role: z.enum(['superadmin', 'admin', 'support', 'user']).optional(),
    data: z.record(z.string()).default({})
  })
});

export const abandonedCartSchema = z.object({
  body: z.object({
    email: z.string().email().optional(),
    items: z.array(z.object({ product: z.string().min(10), quantity: z.coerce.number().int().min(1) })).default([]),
    subtotal: z.coerce.number().min(0).default(0)
  })
});
