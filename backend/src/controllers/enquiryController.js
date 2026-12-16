import env from '../config/env.js';
import Enquiry from '../models/Enquiry.js';
import WebsiteSettings from '../models/WebsiteSettings.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendEnquiryNotificationEmail } from '../utils/email.js';

export const submitEnquiry = asyncHandler(async (req, res) => {
  // Honeypot anti-spam trap: hidden field `website` must remain empty
  if (req.body.website && String(req.body.website).trim() !== '') {
    return res.status(201).json({
      success: true,
      message:
        'Thank you for contacting Zentra Technologies. Our team will get back to you shortly.',
    });
  }

  const enquiry = await Enquiry.create({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    company: req.body.company || '',
    service: req.body.service,
    budget: req.body.budget || '',
    message: req.body.message,
    ipAddress: req.ip || '',
    userAgent: req.get('user-agent') || '',
  });

  try {
    const settings = await WebsiteSettings.findOne({ singletonKey: 'primary' });
    const recipientEmail =
      settings?.contact?.email || process.env.ADMIN_EMAIL || env.smtp.user;
    await sendEnquiryNotificationEmail({
      to: recipientEmail,
      enquiry,
    });
  } catch (err) {
    console.error('Failed to send enquiry notification email:', err.message);
  }

  res.status(201).json({
    success: true,
    message:
      'Thank you for reaching out! Your enquiry has been received and our team will respond within 24 business hours.',
    data: {
      id: enquiry._id,
      name: enquiry.name,
      service: enquiry.service,
      createdAt: enquiry.createdAt,
    },
  });
});

export const getAdminEnquiries = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && req.query.status !== 'all') {
    filter.status = req.query.status;
  }

  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    data: enquiries,
  });
});

export const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    throw new ApiError(404, 'Enquiry not found.');
  }

  if (req.body.status !== undefined) {
    enquiry.status = req.body.status;
  }
  if (req.body.adminNotes !== undefined) {
    enquiry.adminNotes = req.body.adminNotes;
  }

  await enquiry.save();

  res.status(200).json({
    success: true,
    message: 'Enquiry updated successfully.',
    data: enquiry,
  });
});

export const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) {
    throw new ApiError(404, 'Enquiry not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Enquiry deleted successfully.',
  });
});

