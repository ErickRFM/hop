import { z } from 'zod';

export const checkoutSchema = z.object({
  body: z.object({
    items: z
      .array(
        z.object({
          product: z.string().min(10),
          quantity: z.coerce.number().int().min(1).max(30),
          variantSku: z.string().optional()
        })
      )
      .min(1),
    couponCode: z.string().optional(),
    shippingAddress: z.object({
      recipient: z.string().min(2),
      phone: z.string().min(8),
      line1: z.string().min(4),
      line2: z.string().optional(),
      city: z.string().min(2),
      state: z.string().min(2),
      postalCode: z.string().min(4),
      country: z.string().default('MX')
    }),
    paymentProvider: z.enum(['stripe', 'mercadopago', 'manual']).default('manual')
  })
});

export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.enum(['pendiente', 'pagado', 'preparando', 'enviado', 'entregado', 'cancelado', 'reembolsado']),
    tracking: z
      .object({
        carrier: z.string().optional(),
        trackingNumber: z.string().optional(),
        url: z.string().url().optional(),
        note: z.string().optional()
      })
      .optional()
  })
});
