import Blog from '../models/Blog.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createUniqueSlug } from '../utils/slugify.js';

export const getPublicBlogs = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };
  if (req.query.category && req.query.category !== 'All') {
    filter.category = req.query.category;
  }

  const blogs = await Blog.find(filter).sort({ publishedAt: -1, createdAt: -1 });
  res.status(200).json({
    success: true,
    data: blogs,
  });
});

export const getAdminBlogs = asyncHandler(async (_req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    data: blogs,
  });
});

export const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({
    slug: req.params.slug,
    isPublished: true,
  });
  if (!blog) {
    throw new ApiError(404, 'Blog post not found.');
  }

  res.status(200).json({
    success: true,
    data: blog,
  });
});

export const createBlog = asyncHandler(async (req, res) => {
  const slug = await createUniqueSlug(Blog, req.body.slug || req.body.title);
  const blog = await Blog.create({
    title: req.body.title,
    slug,
    excerpt: req.body.excerpt,
    content: req.body.content,
    coverImage: req.body.coverImage || '',
    category: req.body.category,
    tags: Array.isArray(req.body.tags) ? req.body.tags : [],
    authorName: req.body.authorName || 'Zentra Editorial Team',
    readTime: req.body.readTime || '5 min read',
    isPublished:
      req.body.isPublished !== undefined ? Boolean(req.body.isPublished) : true,
    publishedAt: req.body.publishedAt || new Date(),
    seoTitle: req.body.seoTitle || '',
    seoDescription: req.body.seoDescription || '',
  });

  res.status(201).json({
    success: true,
    message: 'Blog post created successfully.',
    data: blog,
  });
});

export const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    throw new ApiError(404, 'Blog post not found.');
  }

  if (req.body.title || req.body.slug) {
    blog.slug = await createUniqueSlug(
      Blog,
      req.body.slug || req.body.title,
      blog._id
    );
  }

  const fields = [
    'title',
    'excerpt',
    'content',
    'coverImage',
    'category',
    'tags',
    'authorName',
    'readTime',
    'isPublished',
    'publishedAt',
    'seoTitle',
    'seoDescription',
  ];

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      blog[field] = req.body[field];
    }
  }

  await blog.save();

  res.status(200).json({
    success: true,
    message: 'Blog post updated successfully.',
    data: blog,
  });
});

export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) {
    throw new ApiError(404, 'Blog post not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Blog post deleted successfully.',
  });
});

