import crypto from 'crypto';
import { env } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';
import { Order } from '../models/Order.js';
import { Transaction } from '../models/Transaction.js';
import { User } from '../models/User.js';
import { adjustInventory } from './inventory.service.js';
import { sendPushToUser } from './notification.service.js';

function timingSafeCompare(left, right) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function verifyStripeSignature(rawBody, signatureHeader) {
  if (!env.STRIPE_WEBHOOK_SECRET) return false;
  const parts = Object.fromEntries(
    signatureHeader
      .split(',')
      .map((part) => part.split('='))
      .filter(([key, value]) => key && value)
  );
  const signedPayload = `${parts.t}.${rawBody}`;
  const expected = crypto.createHmac('sha256', env.STRIPE_WEBHOOK_SECRET).update(signedPayload).digest('hex');
  return Boolean(parts.v1 && timingSafeCompare(expected, parts.v1));
}

function verifyMercadoPagoSignature(rawBody, signatureHeader) {
  if (!env.MERCADO_PAGO_WEBHOOK_SECRET) return false;
  const expected = crypto.createHmac('sha256', env.MERCADO_PAGO_WEBHOOK_SECRET).update(rawBody).digest('hex');
  return Boolean(signatureHeader && timingSafeCompare(expected, signatureHeader));
}

export class PaymentService {
  static async createCheckout(order, provider) {
    const transaction = await Transaction.create({
      order: order._id,
      user: order.user,
      provider,
      amount: order.total,
      currency: 'MXN',
      status: 'pending',
      metadata: {
        orderNumber: order.orderNumber
      }
    });

    const configured =
      (provider === 'stripe' && env.STRIPE_SECRET_KEY) ||
      (provider === 'mercadopago' && env.MERCADO_PAGO_ACCESS_TOKEN) ||
      provider === 'manual';

    const checkoutUrl = configured
      ? `${env.PAYMENT_SUCCESS_URL}?order=${order.orderNumber}&provider=${provider}&transaction=${transaction.id}`
      : '';

    transaction.providerReference = transaction.id;
    await transaction.save();

    return { transaction, checkoutUrl };
  }

  static async handleWebhook(provider, headers, rawBodyBuffer) {
    const rawBody = Buffer.isBuffer(rawBodyBuffer) ? rawBodyBuffer.toString('utf8') : JSON.stringify(rawBodyBuffer ?? {});
    const signatureOk =
      provider === 'stripe'
        ? verifyStripeSignature(rawBody, headers['stripe-signature'] ?? '')
        : verifyMercadoPagoSignature(rawBody, headers['x-signature'] ?? headers['x-mercadopago-signature'] ?? '');

    if (!signatureOk) throw new ApiError(401, 'Invalid payment webhook signature');

    const payload = JSON.parse(rawBody);
    const normalized = this.normalizeWebhook(provider, payload);
    if (!normalized.transactionId && !normalized.orderNumber) throw new ApiError(422, 'Webhook does not include a known transaction reference');

    const transaction =
      (normalized.transactionId && (await Transaction.findById(normalized.transactionId))) ||
      (normalized.orderNumber && (await Transaction.findOne({ 'metadata.orderNumber': normalized.orderNumber })));

    if (!transaction) throw new ApiError(404, 'Transaction not found');
    if (transaction.status === normalized.status) return { transaction, duplicate: true };

    const order = await Order.findById(transaction.order);
    if (!order) throw new ApiError(404, 'Order not found');

    transaction.status = normalized.status;
    transaction.providerPaymentId = normalized.providerPaymentId;
    transaction.rawEventId = normalized.eventId;
    transaction.processedAt = new Date();
    order.payment.status = normalized.status;
    order.payment.transactionId = transaction.id;

    if (normalized.status === 'paid') {
      order.status = 'pagado';
      order.payment.paidAt = new Date();
      const user = await User.findById(order.user);
      if (user && !order.pointsAwarded) {
        user.addPoints(order.pointsEarned, 'purchase');
        await user.save();
        order.pointsAwarded = true;
      }
    }

    if (['failed', 'cancelled', 'refunded'].includes(normalized.status)) {
      order.status = normalized.status === 'refunded' ? 'reembolsado' : 'cancelado';
      if (!order.inventoryReleased) {
        await adjustInventory(order.items, 1);
        order.inventoryReleased = true;
      }
    }

    await Promise.all([transaction.save(), order.save()]);
    await sendPushToUser(order.user, {
      title: 'Pago actualizado',
      body: `Tu pedido ${order.orderNumber} está ${order.status}`,
      data: { orderId: order.id, status: order.status }
    });
    return { transaction, order };
  }

  static normalizeWebhook(provider, payload) {
    if (provider === 'stripe') {
      const object = payload.data?.object ?? {};
      const statusMap = {
        checkout_session_completed: 'paid',
        payment_intent_succeeded: 'paid',
        payment_intent_payment_failed: 'failed',
        charge_refunded: 'refunded'
      };
      return {
        eventId: payload.id,
        providerPaymentId: object.payment_intent ?? object.id,
        transactionId: object.client_reference_id ?? object.metadata?.transactionId,
        orderNumber: object.metadata?.orderNumber,
        status: statusMap[payload.type] ?? 'pending'
      };
    }

    const statusMap = {
      approved: 'paid',
      rejected: 'failed',
      cancelled: 'cancelled',
      refunded: 'refunded',
      charged_back: 'refunded'
    };
    return {
      eventId: payload.id ?? payload.action,
      providerPaymentId: payload.data?.id ?? payload.id,
      transactionId: payload.metadata?.transactionId ?? payload.external_reference,
      orderNumber: payload.metadata?.orderNumber,
      status: statusMap[payload.status] ?? statusMap[payload.action] ?? 'pending'
    };
  }
}
