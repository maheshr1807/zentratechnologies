import rateLimit from 'express-rate-limit';
import env from '../config/env.js';

const skipInTest = () => env.nodeEnv === 'test';

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
  message: {
    success: false,
    message:
      'Too many login attempts from this IP. Please try again after 15 minutes.',
  },
});

export const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
  message: {
    success: false,
    message:
      'Too many password recovery requests. Please wait 15 minutes before retrying.',
  },
});

export const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 6,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
  message: {
    success: false,
    message:
      'Too many enquiries submitted recently. Please try again shortly or email us directly.',
  },
});

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 400,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipInTest,
  validate: {
    xForwardedForHeader: false,
  },
  message: {
    success: false,
    message: 'Rate limit exceeded. Please slow down your requests.',
  },
});

