import test from 'node:test';
import assert from 'node:assert/strict';

process.env.MONGO_URI = process.env.MONGO_URI ?? 'mongodb://localhost:27017/test';
process.env.MONGO_DB_NAME = process.env.MONGO_DB_NAME ?? 'hush_haven_test';
process.env.JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET ?? 'test-access-secret-12345';
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ?? 'test-refresh-secret-12345';

const { PaymentService } = await import('../services/payment.service.js');

test('normalizes stripe paid webhook', () => {
  const result = PaymentService.normalizeWebhook('stripe', {
    id: 'evt_1',
    type: 'checkout_session_completed',
    data: {
      object: {
        id: 'cs_1',
        payment_intent: 'pi_1',
        client_reference_id: 'tx_1',
        metadata: { orderNumber: 'HH-1' }
      }
    }
  });

  assert.equal(result.status, 'paid');
  assert.equal(result.transactionId, 'tx_1');
  assert.equal(result.orderNumber, 'HH-1');
});

test('normalizes mercadopago rejected webhook', () => {
  const result = PaymentService.normalizeWebhook('mercadopago', {
    id: 'mp_evt_1',
    status: 'rejected',
    data: { id: 'pay_1' },
    external_reference: 'tx_2'
  });

  assert.equal(result.status, 'failed');
  assert.equal(result.transactionId, 'tx_2');
});
