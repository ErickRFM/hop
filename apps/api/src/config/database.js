import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  mongoose.set('strictQuery', true);

  await mongoose.connect(env.MONGO_URI, {
    dbName: env.MONGO_DB_NAME,
    autoIndex: env.NODE_ENV !== 'production'
  });

  console.log(`MongoDB connected: ${env.MONGO_DB_NAME}`);
}
