import { Coupon } from '../models/Coupon.js';
import { Product } from '../models/Product.js';
import { ApiError } from '../utils/apiError.js';

export async function priceCheckout(items, couponCode) {
  const productIds = items.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds }, status: 'active' });
  const byId = new Map(products.map((product) => [product.id, product]));

  const orderItems = items.map((item) => {
    const product = byId.get(item.product);
    if (!product) throw new ApiError(404, 'A product in the cart is unavailable');
    const variant = item.variantSku
      ? product.variants.find((entry) => entry.sku === item.variantSku.toUpperCase() && entry.isActive)
      : null;
    if (item.variantSku && !variant) throw new ApiError(404, `${product.name} variant is unavailable`);

    const availableStock = variant ? variant.stock : product.stock;
    if (product.trackInventory && availableStock < item.quantity) throw new ApiError(409, `${product.name} has insufficient stock`);

    const price = variant?.price ?? product.price;
    const pointsEarned = Math.floor(price * item.quantity * product.pointsMultiplier * 0.05);
    return {
      product: product._id,
      name: product.name,
      sku: variant?.sku ?? product.sku,
      variantSku: variant?.sku,
      variantName: variant?.name,
      image: product.images?.[0]?.url,
      quantity: item.quantity,
      price,
      pointsEarned
    };
  });

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const autoCoupon = await Coupon.findOne({ autoApply: true, isActive: true }).sort('-value');
  const coupon = couponCode
    ? await Coupon.findOne({ code: couponCode.toUpperCase() })
    : autoCoupon?.isUsable(subtotal)
      ? autoCoupon
      : null;

  if (couponCode && !coupon?.isUsable(subtotal)) throw new ApiError(422, 'Coupon is invalid or expired');

  let discount = 0;
  if (coupon) {
    if (coupon.type === 'percentage') discount = subtotal * (coupon.value / 100);
    if (coupon.type === 'fixed') discount = coupon.value;
    if (coupon.type === 'free_shipping') discount = 0;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  }

  const shipping = coupon?.type === 'free_shipping' || subtotal >= 1800 ? 0 : 129;
  const tax = Math.round((subtotal - discount) * 0.16 * 100) / 100;
  const total = Math.max(0, Math.round((subtotal - discount + shipping + tax) * 100) / 100);
  const pointsEarned = orderItems.reduce((sum, item) => sum + item.pointsEarned, 0);

  return {
    orderItems,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    pointsEarned,
    coupon
  };
}
