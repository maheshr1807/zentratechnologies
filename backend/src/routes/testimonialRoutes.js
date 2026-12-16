import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createTestimonial,
  deleteTestimonial,
  getAdminTestimonials,
  getPublicTestimonials,
  updateTestimonial,
} from '../controllers/testimonialController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', getPublicTestimonials);
router.get('/admin/all', protectAdmin, getAdminTestimonials);

router.post(
  '/',
  protectAdmin,
  [
    body('clientName')
      .trim()
      .notEmpty()
      .withMessage('Client name is required.'),
    body('role').trim().notEmpty().withMessage('Client role is required.'),
    body('quote').trim().notEmpty().withMessage('Quote is required.'),
    body('rating')
      .optional()
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5.'),
  ],
  validateRequest,
  createTestimonial
);

router.put(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid testimonial ID is required.')],
  validateRequest,
  updateTestimonial
);

router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid testimonial ID is required.')],
  validateRequest,
  deleteTestimonial
);

export default router;

