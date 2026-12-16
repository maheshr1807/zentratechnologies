import dns from 'dns';
import mongoose from 'mongoose';
import env from './env.js';

export const connectDB = async (uri = env.mongodbUri) => {
  mongoose.set('strictQuery', true);
  try {
    return await mongoose.connect(uri, {
      autoIndex: !env.isProduction,
    });
  } catch (err) {
    if (
      uri.startsWith('mongodb+srv://') &&
      (err.code === 'ECONNREFUSED' || String(err.message).includes('querySrv'))
    ) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      return mongoose.connect(uri, {
        autoIndex: !env.isProduction,
      });
    }
    throw err;
  }
};
