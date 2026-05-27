import { asyncHandler } from '../utils/asyncHandler.js';
import { PaymentService } from '../services/payment.service.js';

export const paymentWebhook = asyncHandler(async (req, res) => {
  const provider = req.params.provider;
  const result = await PaymentService.handleWebhook(provider, req.headers, req.body);
  res.json({ success: true, duplicate: Boolean(result.duplicate) });
});
