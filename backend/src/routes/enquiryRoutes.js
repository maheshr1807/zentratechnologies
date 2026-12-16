import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  deleteEnquiry,
  getAdminEnquiries,
  submitEnquiry,
  updateEnquiry,
} from '../controllers/enquiryController.js';
import { protectAdmin } from '../middleware/auth.js';
import { enquiryLimiter } from '../middleware/rateLimiters.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post(
  '/',
  enquiryLimiter,
  [
    body('name')
      .trim()
      .isLength({ min: 2, max: 120 })
      .withMessage('Please enter your full name (minimum 2 characters).'),
    body('email').trim().isEmail().withMessage('Please provide a valid email address.'),
    body('phone')
      .trim()
      .isLength({ min: 6, max: 30 })
      .withMessage('Please provide a valid phone or WhatsApp number.'),
    body('service')
      .trim()
      .notEmpty()
      .withMessage('Please select a service.'),
    body('message')
      .trim()
      .isLength({ min: 10, max: 3000 })
      .withMessage('Please enter a project message of at least 10 characters.'),
  ],
  validateRequest,
  submitEnquiry
);

router.get('/admin/all', protectAdmin, getAdminEnquiries);

router.put(
  '/:id',
  protectAdmin,
  [
    param('id').isMongoId().withMessage('Valid enquiry ID is required.'),
    body('status')
      .optional()
      .isIn(['new', 'in-review', 'replied', 'archived'])
      .withMessage('Invalid enquiry status.'),
  ],
  validateRequest,
  updateEnquiry
);

router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid enquiry ID is required.')],
  validateRequest,
  deleteEnquiry
);

export default router;

