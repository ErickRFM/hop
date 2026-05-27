import { getFirebaseApp } from '../config/firebase.js';
import { User } from '../models/User.js';

export async function sendPushToUser(userId, payload) {
  const app = getFirebaseApp();
  if (!app) return { skipped: true, reason: 'Firebase not configured' };

  const user = await User.findById(userId).select('firebaseTokens');
  const tokens = user?.firebaseTokens ?? [];
  if (!tokens.length) return { skipped: true, reason: 'No device tokens' };

  const messaging = app.messaging();
  const response = await messaging.sendEachForMulticast({
    tokens,
    notification: {
      title: payload.title,
      body: payload.body
    },
    data: payload.data ?? {}
  });

  return { successCount: response.successCount, failureCount: response.failureCount };
}

export async function sendPushToAudience({ role, title, body, data = {} }) {
  const query = role ? { role, status: 'active' } : { status: 'active' };
  const users = await User.find(query).select('firebaseTokens');
  const tokens = users.flatMap((user) => user.firebaseTokens ?? []);
  const app = getFirebaseApp();
  if (!app || !tokens.length) return { skipped: true, count: tokens.length };

  const response = await app.messaging().sendEachForMulticast({
    tokens,
    notification: { title, body },
    data
  });
  return { successCount: response.successCount, failureCount: response.failureCount };
}
