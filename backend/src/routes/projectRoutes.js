import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createProject,
  deleteProject,
  getAdminProjects,
  getProjectBySlug,
  getPublicProjects,
  updateProject,
} from '../controllers/projectController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', getPublicProjects);
router.get('/admin/all', protectAdmin, getAdminProjects);
router.get('/:slug', getProjectBySlug);

router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().notEmpty().withMessage('Project title is required.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
    body('summary').trim().notEmpty().withMessage('Summary is required.'),
  ],
  validateRequest,
  createProject
);

router.put(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid project ID is required.')],
  validateRequest,
  updateProject
);

router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid project ID is required.')],
  validateRequest,
  deleteProject
);

export default router;

