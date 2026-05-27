import { Order } from '../models/Order.js';
import { Coupon } from '../models/Coupon.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { priceCheckout } from '../services/pricing.service.js';
import { sendPushToUser } from '../services/notification.service.js';
import { PaymentService } from '../services/payment.service.js';
import { adjustInventory } from '../services/inventory.service.js';

export const checkout = asyncHandler(async (req, res) => {
  const priced = await priceCheckout(req.body.items, req.body.couponCode);
  const order = await Order.create({
    user: req.user._id,
    items: priced.orderItems,
    shippingAddress: req.body.shippingAddress,
    payment: { provider: req.body.paymentProvider, status: 'pending' },
    coupon: priced.coupon ? { code: priced.coupon.code, discount: priced.discount } : undefined,
    subtotal: priced.subtotal,
    discount: priced.discount,
    shipping: priced.shipping,
    tax: priced.tax,
    total: priced.total,
    pointsEarned: priced.pointsEarned
  });

  await adjustInventory(priced.orderItems, -1);

  if (priced.coupon) await Coupon.updateOne({ _id: priced.coupon._id }, { $inc: { usedCount: 1 } });
  const payment = await PaymentService.createCheckout(order, req.body.paymentProvider);
  order.payment.transactionId = payment.transaction.id;
  order.payment.checkoutUrl = payment.checkoutUrl;
  await order.save();

  res.status(201).json({ success: true, order, payment: { checkoutUrl: payment.checkoutUrl, transactionId: payment.transaction.id } });
});

export const myOrders = asyncHandler(async (req, res) => {
  const items = await Order.find({ user: req.user._id }).populate('items.product').sort('-createdAt');
  res.json({ success: true, items });
});

export const getOrder = asyncHandler(async (req, res) => {
  const filter = { _id: req.params.id };
  if (req.user.role !== 'admin') filter.user = req.user._id;
  const order = await Order.findOne(filter).populate('items.product user', 'name email images price');
  if (!order) throw new ApiError(404, 'Order not found');
  res.json({ success: true, order });
});

export const listOrders = asyncHandler(async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  const items = await Order.find(filter).populate('user', 'name email').sort('-createdAt').limit(200);
  res.json({ success: true, items });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, 'Order not found');
  order.status = req.body.status;
  if (req.body.status === 'pagado' && !order.pointsAwarded) {
    const user = await User.findById(order.user);
    if (user) {
      user.addPoints(order.pointsEarned, 'purchase');
      await user.save();
      order.pointsAwarded = true;
    }
    order.payment.status = 'paid';
    order.payment.paidAt = order.payment.paidAt ?? new Date();
  }
  if (['cancelado', 'reembolsado'].includes(req.body.status) && !order.inventoryReleased) {
    await adjustInventory(order.items, 1);
    order.inventoryReleased = true;
    order.payment.status = req.body.status === 'reembolsado' ? 'refunded' : 'cancelled';
  }
  if (req.body.tracking) {
    order.tracking = {
      ...order.tracking,
      carrier: req.body.tracking.carrier ?? order.tracking?.carrier,
      trackingNumber: req.body.tracking.trackingNumber ?? order.tracking?.trackingNumber,
      url: req.body.tracking.url ?? order.tracking?.url,
      events: [
        ...(order.tracking?.events ?? []),
        { status: req.body.status, note: req.body.tracking.note ?? 'Order status updated' }
      ]
    };
  }
  await order.save();
  await sendPushToUser(order.user, { title: 'Pedido actualizado', body: `Tu pedido ${order.orderNumber} ahora está ${order.status}` });
  res.json({ success: true, order });
});
