import nodemailer from 'nodemailer';
import env from '../config/env.js';

const isSmtpConfigured = () =>
  process.env.NODE_ENV !== 'test' &&
  Boolean(
    env.smtp.host &&
      env.smtp.host !== 'smtp.example.com' &&
      env.smtp.user &&
      env.smtp.pass
  );

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;
  if (!isSmtpConfigured()) return null;

  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });
  return transporter;
};

export const sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
  const subject = 'Zentra Technologies - Admin Password Reset Request';
  const text = [
    `Hello ${name || 'Administrator'},`,
    '',
    'We received a request to reset the password for your Zentra Technologies Admin account.',
    `Use the link below within ${env.resetTokenExpiresMinutes} minutes to set a new password:`,
    resetUrl,
    '',
    'If you did not request this reset, you can safely ignore this email. Your password remains unchanged.',
    '',
    'Zentra Technologies Security Team',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #111827; background: #F8FAFC; border-radius: 12px;">
      <div style="background: #0B1020; color: #FFFFFF; padding: 20px 24px; border-radius: 10px 10px 0 0;">
        <h2 style="margin: 0; font-size: 20px;">Zentra Technologies</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #94A3B8;">Admin Security Notification</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px; border: 1px solid #E2E8F0; border-top: none; border-radius: 0 0 10px 10px;">
        <p style="margin-top: 0;">Hello ${name || 'Administrator'},</p>
        <p>We received a request to reset your Zentra Technologies admin password. This verification link expires in <strong>${env.resetTokenExpiresMinutes} minutes</strong> and can only be used once.</p>
        <p style="margin: 24px 0;">
          <a href="${resetUrl}" style="display: inline-block; background: #2563EB; color: #FFFFFF; text-decoration: none; padding: 12px 22px; border-radius: 8px; font-weight: 600;">Reset Admin Password</a>
        </p>
        <p style="font-size: 13px; color: #475569; word-break: break-all;">Or copy and paste this URL: ${resetUrl}</p>
        <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
        <p style="font-size: 12px; color: #64748B; margin-bottom: 0;">If you did not request a password reset, please ignore this message.</p>
      </div>
    </div>
  `;

  const mailTransport = getTransporter();
  if (!mailTransport) {
    if (!env.isProduction) {
      console.info(
        `[DEV EMAIL] SMTP not configured. Password reset email target=${to} url=${resetUrl}`
      );
      return { delivered: false, devLogged: true };
    }
    throw new Error('SMTP transport is not configured in production.');
  }

  const info = await mailTransport.sendMail({
    from: env.smtp.from,
    to,
    subject,
    text,
    html,
  });

  console.info(
    `[EMAIL] Password reset sent to=${to} messageId=${info.messageId}`
  );

  return { delivered: true };
};

const escapeHtml = (value) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const sendEnquiryNotificationEmail = async ({ to, enquiry }) => {
  if (!to) return { delivered: false };

  const subject = `New Project Enquiry: ${enquiry.service} — ${enquiry.name}`;
  const text = [
    'New contact enquiry received on Zentra Technologies:',
    '',
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Company: ${enquiry.company || 'N/A'}`,
    `Service: ${enquiry.service}`,
    `Budget: ${enquiry.budget || 'Not specified'}`,
    '',
    'Message:',
    enquiry.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827; background: #F8FAFC; border-radius: 12px;">
      <div style="background: #0B1020; color: #FFFFFF; padding: 20px 24px; border-radius: 10px 10px 0 0;">
        <h2 style="margin: 0; font-size: 18px;">New Contact Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #94A3B8;">Zentra Technologies Lead Notification</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px; border: 1px solid #E2E8F0; border-top: none; border-radius: 0 0 10px 10px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #64748B; width: 120px;"><strong>Name</strong></td><td>${escapeHtml(enquiry.name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;"><strong>Email</strong></td><td>${escapeHtml(enquiry.email)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;"><strong>Phone</strong></td><td>${escapeHtml(enquiry.phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;"><strong>Company</strong></td><td>${escapeHtml(enquiry.company || 'N/A')}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;"><strong>Service</strong></td><td>${escapeHtml(enquiry.service)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;"><strong>Budget</strong></td><td>${escapeHtml(enquiry.budget || 'Not specified')}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background: #F8FAFC; border-radius: 8px; border: 1px solid #E2E8F0;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: bold; color: #64748B; text-transform: uppercase;">Message</p>
          <p style="margin: 0; white-space: pre-line; font-size: 14px;">${escapeHtml(enquiry.message)}</p>
        </div>
      </div>
    </div>
  `;

  const mailTransport = getTransporter();
  if (!mailTransport) {
    if (!env.isProduction) {
      console.info(
        `[DEV EMAIL] SMTP not configured. Enquiry notification target=${to} from=${enquiry.email}`
      );
      return { delivered: false, devLogged: true };
    }
    return { delivered: false };
  }

  const info = await mailTransport.sendMail({
    from: env.smtp.from,
    to,
    replyTo: enquiry.email,
    subject,
    text,
    html,
  });

  console.info(
    `[EMAIL] Enquiry notification sent to=${to} messageId=${info.messageId}`
  );

  return { delivered: true };
};

