import { Router } from 'express';
import {
  getPublicSettings,
  updateSettings,
} from '../controllers/settingsController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', getPublicSettings);
router.put('/', protectAdmin, updateSettings);

export default router;

