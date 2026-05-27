import { connectDatabase } from '../config/database.js';
import { Category } from '../models/Category.js';
import { Coupon } from '../models/Coupon.js';
import { Product } from '../models/Product.js';
import { Reward } from '../models/Reward.js';
import { User } from '../models/User.js';
import { Banner } from '../models/Banner.js';
import { Membership } from '../models/Membership.js';

const image = (seed) => `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1200&q=85`;

async function upsertCategory(data) {
  return Category.findOneAndUpdate({ slug: data.slug }, data, { upsert: true, new: true, setDefaultsOnInsert: true });
}

async function upsertProduct(data) {
  return Product.findOneAndUpdate({ sku: data.sku }, data, { upsert: true, new: true, setDefaultsOnInsert: true });
}

async function main() {
  await connectDatabase();

  const categories = await Promise.all([
    upsertCategory({
      name: 'Bienestar Premium',
      slug: 'bienestar-premium',
      description: 'Selección discreta de experiencias de autocuidado, lujo y bienestar íntimo.',
      image: image('photo-1515378791036-0648a3ef77b2'),
      order: 1
    }),
    upsertCategory({
      name: 'Parejas',
      slug: 'parejas',
      description: 'Productos pensados para compartir, conectar y explorar con elegancia.',
      image: image('photo-1519741497674-611481863552'),
      order: 2
    }),
    upsertCategory({
      name: 'Accesorios',
      slug: 'accesorios',
      description: 'Complementos minimalistas, seguros y de entrega discreta.',
      image: image('photo-1500530855697-b586d89ba3ee'),
      order: 3
    })
  ]);

  const [wellness, couples, accessories] = categories;

  await Promise.all([
    upsertProduct({
      name: 'Aura Silk Massager',
      subtitle: 'Diseño silencioso con acabado premium',
      description:
        'Masajeador de silicona médica con carga USB-C, estuche discreto y modos de intensidad para rituales de bienestar personal.',
      discreetDescription: 'Envío neutro, factura privada y empaque minimalista.',
      price: 1890,
      compareAtPrice: 2290,
      sku: 'HH-AURA-SILK',
      stock: 36,
      variants: [
        { name: 'Onyx', sku: 'HH-AURA-SILK-ONX', stock: 18, attributes: { color: 'Onyx' } },
        { name: 'Pearl', sku: 'HH-AURA-SILK-PRL', stock: 18, attributes: { color: 'Pearl' } }
      ],
      category: wellness._id,
      tags: ['premium', 'silencioso', 'recargable', 'wellness'],
      attributes: { material: 'Silicona médica', waterproof: true, rechargeable: true, intensity: '10 modos' },
      images: [{ url: image('photo-1608571423902-eed4a5ad8108'), alt: 'Aura Silk Massager', isPrimary: true }],
      pointsMultiplier: 2,
      isFeatured: true,
      isRecommended: true,
      status: 'active'
    }),
    upsertProduct({
      name: 'Noir Couple Kit',
      subtitle: 'Set elegante para experiencias compartidas',
      description:
        'Kit premium con accesorios suaves, guía de uso responsable y presentación tipo gift box para parejas.',
      discreetDescription: 'Nombre externo del paquete: Hush Haven Studio.',
      price: 2490,
      sku: 'HH-NOIR-KIT',
      stock: 22,
      variants: [{ name: 'Gift Box', sku: 'HH-NOIR-KIT-GIFT', stock: 22 }],
      category: couples._id,
      tags: ['parejas', 'kit', 'regalo', 'vip'],
      attributes: { material: 'Silicona médica y satín', size: 'Gift box' },
      images: [{ url: image('photo-1515886657613-9f3515b0c78f'), alt: 'Noir Couple Kit', isPrimary: true }],
      pointsMultiplier: 2.5,
      isFeatured: true,
      isRecommended: true,
      status: 'active'
    }),
    upsertProduct({
      name: 'Velvet Care Essentials',
      subtitle: 'Accesorios discretos de cuidado y limpieza',
      description:
        'Bundle de limpieza especializada, pouch de viaje y tarjetas de cuidado para mantener tus productos impecables.',
      discreetDescription: 'Ideal para envíos recurrentes y membresías VIP.',
      price: 690,
      sku: 'HH-VELVET-CARE',
      stock: 80,
      variants: [{ name: 'Travel', sku: 'HH-VELVET-CARE-TRAVEL', stock: 80 }],
      category: accessories._id,
      tags: ['cuidado', 'limpieza', 'accesorios'],
      attributes: { size: 'Travel', material: 'Textil y solución especializada' },
      images: [{ url: image('photo-1518005020951-eccb494ad742'), alt: 'Velvet Care Essentials', isPrimary: true }],
      isRecommended: true,
      status: 'active'
    }),
    upsertProduct({
      name: 'Diamond VIP Box',
      subtitle: 'Membresía mensual con curaduría premium',
      description:
        'Caja mensual con selección personalizada, beneficios de puntos, cupones automáticos y atención prioritaria.',
      discreetDescription: 'Suscripción con cancelación flexible.',
      price: 3190,
      sku: 'HH-DIAMOND-VIP',
      stock: 15,
      variants: [{ name: 'Monthly', sku: 'HH-DIAMOND-VIP-MONTHLY', stock: 15 }],
      category: wellness._id,
      tags: ['vip', 'membresia', 'curaduria'],
      attributes: { size: 'Monthly box' },
      images: [{ url: image('photo-1523275335684-37898b6baf30'), alt: 'Diamond VIP Box', isPrimary: true }],
      pointsMultiplier: 3,
      isFeatured: true,
      status: 'active'
    })
  ]);

  await Promise.all([
    Coupon.findOneAndUpdate(
      { code: 'NOIR15' },
      { code: 'NOIR15', description: 'Bienvenida premium', type: 'percentage', value: 15, maxDiscount: 600, autoApply: true },
      { upsert: true, new: true }
    ),
    Coupon.findOneAndUpdate(
      { code: 'ENVIOVIP' },
      { code: 'ENVIOVIP', description: 'Envio discreto gratis', type: 'free_shipping', value: 0, minSubtotal: 1000 },
      { upsert: true, new: true }
    ),
    Reward.findOneAndUpdate(
      { name: 'Cupón Noir 10%' },
      { name: 'Cupón Noir 10%', description: 'Descuento para tu próxima compra', pointsCost: 600, type: 'coupon', payload: { couponCode: 'NOIR10' } },
      { upsert: true, new: true }
    ),
    Reward.findOneAndUpdate(
      { name: 'Envío discreto express' },
      { name: 'Envío discreto express', description: 'Canjea envío express sin costo', pointsCost: 900, type: 'shipping' },
      { upsert: true, new: true }
    ),
    Reward.findOneAndUpdate(
      { name: 'Upgrade VIP Black' },
      { name: 'Upgrade VIP Black', description: 'Acceso VIP por 30 días', pointsCost: 2500, type: 'vip', payload: { vipDays: 30 }, levelRequired: 'Onyx' },
      { upsert: true, new: true }
    ),
    Membership.findOneAndUpdate(
      { tier: 'silver' },
      { name: 'VIP Silver', tier: 'silver', price: 299, durationDays: 30, pointsMultiplier: 1.2, benefits: ['Envío preferente', 'Cupones privados'] },
      { upsert: true, new: true }
    ),
    Membership.findOneAndUpdate(
      { tier: 'black' },
      { name: 'VIP Black', tier: 'black', price: 599, durationDays: 30, pointsMultiplier: 1.6, benefits: ['Curaduría mensual', 'Soporte prioritario'] },
      { upsert: true, new: true }
    ),
    Banner.findOneAndUpdate(
      { title: 'Compra discreta premium' },
      {
        title: 'Compra discreta premium',
        subtitle: 'Empaque neutro, recompensas y beneficios VIP.',
        placement: 'mobile-home',
        order: 1,
        image: { url: image('photo-1522335789203-aabd1fc54bc9'), alt: 'Hush Haven premium' }
      },
      { upsert: true, new: true }
    )
  ]);

  const adminEmail = 'admin@hushhaven.local';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: 'Hush Admin',
      email: adminEmail,
      password: 'Admin12345!',
      role: 'superadmin'
    });
  }

  const userEmail = 'cliente@hushhaven.local';
  const existingUser = await User.findOne({ email: userEmail });
  if (!existingUser) {
    const user = await User.create({
      name: 'Cliente Velvet',
      email: userEmail,
      password: 'Cliente12345!'
    });
    user.addPoints(850, 'seed-points');
    await user.save();
  }

  console.log('Seed complete');
  console.log('Admin login: admin@hushhaven.local / Admin12345!');
  console.log('User login: cliente@hushhaven.local / Cliente12345!');
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
