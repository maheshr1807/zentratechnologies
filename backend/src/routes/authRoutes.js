import { Router } from 'express';
import { body } from 'express-validator';
import {
  changePassword,
  forgotPassword,
  getMe,
  login,
  logout,
  resetPassword,
  verifyResetToken,
} from '../controllers/authController.js';
import { protectAdmin } from '../middleware/auth.js';
import {
  forgotPasswordLimiter,
  loginLimiter,
} from '../middleware/rateLimiters.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post(
  '/login',
  loginLimiter,
  [
    body('email').trim().isEmail().withMessage('Valid email is required.'),
    body('password')
      .isString()
      .notEmpty()
      .withMessage('Password is required.'),
  ],
  validateRequest,
  login
);

router.post('/logout', logout);

router.get('/me', protectAdmin, getMe);

router.put(
  '/change-password',
  protectAdmin,
  [
    body('currentPassword')
      .isString()
      .notEmpty()
      .withMessage('Current password is required.'),
    body('newPassword')
      .isString()
      .isLength({ min: 8, max: 128 })
      .withMessage('New password must be between 8 and 128 characters.'),
  ],
  validateRequest,
  changePassword
);

router.post(
  '/forgot-password',
  forgotPasswordLimiter,
  [body('email').trim().isEmail().withMessage('Valid email is required.')],
  validateRequest,
  forgotPassword
);

router.get('/verify-reset-token/:token', verifyResetToken);

router.post(
  '/reset-password/:token',
  forgotPasswordLimiter,
  [
    body('password')
      .isString()
      .isLength({ min: 8, max: 128 })
      .withMessage('New password must be between 8 and 128 characters.'),
  ],
  validateRequest,
  resetPassword
);

export default router;

