import { z } from 'zod';

const productBody = z.object({
  name: z.string().min(2),
  subtitle: z.string().optional(),
  description: z.string().min(10),
  discreetDescription: z.string().optional(),
  price: z.coerce.number().min(0),
  compareAtPrice: z.coerce.number().min(0).optional(),
  cost: z.coerce.number().min(0).optional(),
  currency: z.string().default('MXN'),
  sku: z.string().min(2),
  stock: z.coerce.number().int().min(0).default(0),
  lowStockThreshold: z.coerce.number().int().min(0).default(5),
  trackInventory: z.boolean().default(true),
  variants: z
    .array(
      z.object({
        name: z.string().min(1),
        sku: z.string().min(2),
        price: z.coerce.number().min(0).optional(),
        stock: z.coerce.number().int().min(0).default(0),
        lowStockThreshold: z.coerce.number().int().min(0).default(3),
        attributes: z.record(z.string()).optional(),
        isActive: z.boolean().default(true)
      })
    )
    .default([]),
  category: z.string().min(10),
  tags: z.array(z.string()).default([]),
  attributes: z
    .object({
      color: z.string().optional(),
      material: z.string().optional(),
      size: z.string().optional(),
      intensity: z.string().optional(),
      waterproof: z.boolean().optional(),
      rechargeable: z.boolean().optional()
    })
    .optional(),
  images: z
    .array(
      z.object({
        url: z.string().url(),
        publicId: z.string().optional(),
        alt: z.string().optional(),
        isPrimary: z.boolean().optional()
      })
    )
    .default([]),
  pointsMultiplier: z.coerce.number().min(1).default(1),
  isFeatured: z.boolean().default(false),
  isRecommended: z.boolean().default(false),
  status: z.enum(['draft', 'active', 'archived']).default('draft')
});

export const createProductSchema = z.object({ body: productBody });
export const updateProductSchema = z.object({ body: productBody.partial() });

export const productQuerySchema = z.object({
  query: z.object({
    q: z.string().optional(),
    category: z.string().optional(),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    tags: z.string().optional(),
    featured: z.coerce.boolean().optional(),
    recommended: z.coerce.boolean().optional(),
    status: z.enum(['draft', 'active', 'archived']).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(60).default(12),
    sort: z.string().default('-createdAt')
  })
});
