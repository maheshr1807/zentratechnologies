import { Router } from 'express';
import { param } from 'express-validator';
import {
  deleteMedia,
  getAdminMedia,
  uploadMedia,
} from '../controllers/mediaController.js';
import { protectAdmin } from '../middleware/auth.js';
import { uploadImage, uploadVideo } from '../middleware/upload.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', protectAdmin, getAdminMedia);
router.post('/upload', protectAdmin, uploadImage.single('image'), uploadMedia);
router.post(
  '/upload-video',
  protectAdmin,
  uploadVideo.single('video'),
  uploadMedia
);
router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid media ID is required.')],
  validateRequest,
  deleteMedia
);

export default router;

