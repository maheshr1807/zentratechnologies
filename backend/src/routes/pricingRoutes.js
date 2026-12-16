import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createPricingPlan,
  deletePricingPlan,
  getAdminPricing,
  getPublicPricing,
  updatePricingPlan,
} from '../controllers/pricingController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', getPublicPricing);
router.get('/admin/all', protectAdmin, getAdminPricing);

router.post(
  '/',
  protectAdmin,
  [
    body('name').trim().notEmpty().withMessage('Plan name is required.'),
    body('priceINR')
      .isNumeric()
      .withMessage('Valid INR price is required.'),
    body('priceUSD')
      .isNumeric()
      .withMessage('Valid USD price is required.'),
    body('description')
      .trim()
      .notEmpty()
      .withMessage('Plan description is required.'),
  ],
  validateRequest,
  createPricingPlan
);

router.put(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid plan ID is required.')],
  validateRequest,
  updatePricingPlan
);

router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid plan ID is required.')],
  validateRequest,
  deletePricingPlan
);

export default router;

