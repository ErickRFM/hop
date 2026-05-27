import { Product } from '../models/Product.js';

export async function adjustInventory(items, direction = -1) {
  await Promise.all(
    items.map((item) => {
      const delta = direction * item.quantity;
      if (item.variantSku) {
        return Product.updateOne(
          { _id: item.product, 'variants.sku': item.variantSku },
          { $inc: { 'variants.$.stock': delta, salesCount: direction < 0 ? item.quantity : -item.quantity } }
        );
      }
      return Product.updateOne(
        { _id: item.product },
        { $inc: { stock: delta, salesCount: direction < 0 ? item.quantity : -item.quantity } }
      );
    })
  );
}

export function isLowStock(product) {
  const baseLow = product.trackInventory && product.stock <= product.lowStockThreshold;
  const variantLow = product.variants?.some((variant) => variant.isActive && variant.stock <= variant.lowStockThreshold);
  return baseLow || variantLow;
}
