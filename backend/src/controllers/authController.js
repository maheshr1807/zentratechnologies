import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import Admin from '../models/Admin.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendPasswordResetEmail } from '../utils/email.js';

const signToken = (admin) =>
  jwt.sign({ id: admin._id.toString(), role: admin.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

const getCookieOptions = () => ({
  httpOnly: true,
  secure: env.cookieSecure,
  sameSite: env.cookieSameSite,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
});

const sanitizeAdminResponse = (admin) => ({
  id: admin._id,
  name: admin.name,
  email: admin.email,
  role: admin.role,
  lastLoginAt: admin.lastLoginAt,
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = String(email || '').trim().toLowerCase();

  const admin = await Admin.findOne({ email: normalizedEmail }).select(
    '+passwordHash'
  );

  if (!admin) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (admin.isLocked) {
    throw new ApiError(
      423,
      'Account temporarily locked due to multiple failed login attempts. Try again later.'
    );
  }

  const isValid = await admin.comparePassword(password);
  if (!isValid) {
    await admin.recordFailedLogin();
    throw new ApiError(401, 'Invalid email or password.');
  }

  await admin.resetLoginAttempts();
  const token = signToken(admin);
  res.cookie(env.cookieName, token, getCookieOptions());

  res.status(200).json({
    success: true,
    message: 'Authenticated successfully.',
    data: {
      admin: sanitizeAdminResponse(admin),
    },
  });
});

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(env.cookieName, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    path: '/',
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      admin: sanitizeAdminResponse(req.admin),
    },
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin._id).select('+passwordHash');

  if (!admin) {
    throw new ApiError(404, 'Admin account not found.');
  }

  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(401, 'Current password is incorrect.');
  }

  await admin.setPassword(newPassword);
  admin.resetPasswordTokenHash = undefined;
  admin.resetPasswordExpires = undefined;
  await admin.save();

  const token = signToken(admin);
  res.cookie(env.cookieName, token, getCookieOptions());

  res.status(200).json({
    success: true,
    message: 'Password updated successfully.',
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const normalizedEmail = String(req.body.email || '')
    .trim()
    .toLowerCase();

  const genericResponse = {
    success: true,
    message:
      'If an administrator account matches that email address, a password reset link has been sent.',
  };

  const admin = await Admin.findOne({ email: normalizedEmail });
  if (!admin) {
    return res.status(200).json(genericResponse);
  }

  const rawToken = admin.createPasswordResetToken(env.resetTokenExpiresMinutes);
  await admin.save({ validateBeforeSave: false });

  const resetUrl = `${env.frontendUrl.replace(/\/$/, '')}/admin/reset-password/${rawToken}`;

  try {
    await sendPasswordResetEmail({
      to: admin.email,
      name: admin.name,
      resetUrl,
    });
  } catch (err) {
    admin.resetPasswordTokenHash = undefined;
    admin.resetPasswordExpires = undefined;
    await admin.save({ validateBeforeSave: false });
    console.error('Failed to send password reset email:', err.message);
  }

  return res.status(200).json(genericResponse);
});

const hashResetToken = (rawToken) =>
  crypto.createHash('sha256').update(String(rawToken)).digest('hex');

export const verifyResetToken = asyncHandler(async (req, res) => {
  const { token } = req.params;
  if (!token || token.length < 32) {
    throw new ApiError(400, 'Invalid or expired password reset token.');
  }

  const tokenHash = hashResetToken(token);
  const admin = await Admin.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpires: { $gt: new Date() },
  });

  if (!admin) {
    throw new ApiError(400, 'Invalid or expired password reset token.');
  }

  res.status(200).json({
    success: true,
    message: 'Reset token is valid.',
    data: { valid: true },
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!token || token.length < 32) {
    throw new ApiError(400, 'Invalid or expired password reset token.');
  }

  const tokenHash = hashResetToken(token);
  const admin = await Admin.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpires: { $gt: new Date() },
  }).select('+passwordHash +resetPasswordTokenHash +resetPasswordExpires');

  if (!admin) {
    throw new ApiError(400, 'Invalid or expired password reset token.');
  }

  await admin.setPassword(password);
  admin.resetPasswordTokenHash = undefined;
  admin.resetPasswordExpires = undefined;
  admin.failedLoginAttempts = 0;
  admin.lockUntil = undefined;
  await admin.save();

  res.clearCookie(env.cookieName, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    path: '/',
  });

  res.status(200).json({
    success: true,
    message:
      'Your password has been reset successfully. You may now sign in with your new password.',
  });
});

