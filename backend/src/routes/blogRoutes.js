import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createBlog,
  deleteBlog,
  getAdminBlogs,
  getBlogBySlug,
  getPublicBlogs,
  updateBlog,
} from '../controllers/blogController.js';
import { protectAdmin } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', getPublicBlogs);
router.get('/admin/all', protectAdmin, getAdminBlogs);
router.get('/:slug', getBlogBySlug);

router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().notEmpty().withMessage('Blog title is required.'),
    body('excerpt').trim().notEmpty().withMessage('Excerpt is required.'),
    body('content').trim().notEmpty().withMessage('Content is required.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
  ],
  validateRequest,
  createBlog
);

router.put(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid blog ID is required.')],
  validateRequest,
  updateBlog
);

router.delete(
  '/:id',
  protectAdmin,
  [param('id').isMongoId().withMessage('Valid blog ID is required.')],
  validateRequest,
  deleteBlog
);

export default router;

