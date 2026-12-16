import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const parseOrigins = (raw) =>
  (raw || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  trustProxy: process.env.TRUST_PROXY === 'true',
  mongodbUri:
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/zentra_technologies',
  jwtSecret:
    process.env.JWT_SECRET ||
    (process.env.NODE_ENV === 'production'
      ? ''
      : 'dev-only-zentra-secret-change-before-production-minimum-32-chars'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: process.env.COOKIE_NAME || 'zentra_admin_token',
  cookieSecure:
    process.env.COOKIE_SECURE !== undefined
      ? process.env.COOKIE_SECURE === 'true'
      : process.env.NODE_ENV === 'production',
  cookieSameSite:
    process.env.COOKIE_SAME_SITE ||
    (process.env.NODE_ENV === 'production' ? 'none' : 'lax'),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  corsOrigins: parseOrigins(
    process.env.CORS_ORIGINS ||
      process.env.FRONTEND_URL ||
      'http://localhost:5173,http://127.0.0.1:5173'
  ),
  resetTokenExpiresMinutes:
    Number(process.env.RESET_TOKEN_EXPIRES_MINUTES) || 15,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from:
      process.env.EMAIL_FROM ||
      '"Zentra Technologies" <no-reply@zentratechnologies.com>',
  },
  maxUploadSizeBytes:
    (Number(process.env.MAX_UPLOAD_SIZE_MB) || 5) * 1024 * 1024,
};

if (env.isProduction && (!env.jwtSecret || env.jwtSecret.length < 32)) {
  throw new Error(
    'FATAL: JWT_SECRET must be set to at least 32 characters in production.'
  );
}

export default env;

