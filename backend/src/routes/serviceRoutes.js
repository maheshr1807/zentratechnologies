import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createService,
  deleteService,
  getAdminServices,
  getPublicServices,
  getServiceBySlug,
  updateService,
} from '../controllers/serviceController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', getPublicServices);
router.get('/admin/all', protectAdmin, getAdminServices);
router.get('/:slug', getServiceBySlug);

router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().notEmpty().withMessage('Service title is required.'),
    body('shortDescription')
      .trim()
      .notEmpty()
      .withMessage('Short description is required.'),
    body('description')
      .trim()
      .notEmpty()
      .withMessage('Full description is required.'),
  ],
  validateRequest,
  createService
);

router.put(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid service ID is required.')],
  validateRequest,
  updateService
);

router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid service ID is required.')],
  validateRequest,
  deleteService
);

export default router;

