import Project from '../models/Project.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createUniqueSlug } from '../utils/slugify.js';

export const getPublicProjects = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };
  if (req.query.featured === 'true') {
    filter.isFeatured = true;
  }
  if (req.query.category && req.query.category !== 'All') {
    filter.category = req.query.category;
  }

  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.status(200).json({
    success: true,
    data: projects,
  });
});

export const getAdminProjects = asyncHandler(async (_req, res) => {
  const projects = await Project.find().sort({ order: 1, createdAt: -1 });
  res.status(200).json({
    success: true,
    data: projects,
  });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    slug: req.params.slug,
    isPublished: true,
  });
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  res.status(200).json({
    success: true,
    data: project,
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const slug = await createUniqueSlug(Project, req.body.slug || req.body.title);
  const project = await Project.create({
    title: req.body.title,
    slug,
    category: req.body.category,
    clientName: req.body.clientName || 'Confidential Client',
    summary: req.body.summary,
    description: req.body.description || req.body.summary || '',
    challenge: req.body.challenge || '',
    solution: req.body.solution || '',
    results: Array.isArray(req.body.results) ? req.body.results : [],
    techStack: Array.isArray(req.body.techStack) ? req.body.techStack : [],
    coverImage: req.body.coverImage || '',
    videoUrl: req.body.videoUrl || '',
    galleryImages: Array.isArray(req.body.galleryImages)
      ? req.body.galleryImages
      : [],
    liveUrl: req.body.liveUrl || '',
    repoUrl: req.body.repoUrl || '',
    isFeatured: Boolean(req.body.isFeatured),
    order: Number(req.body.order) || 0,
    isPublished:
      req.body.isPublished !== undefined ? Boolean(req.body.isPublished) : true,
    seoTitle: req.body.seoTitle || '',
    seoDescription: req.body.seoDescription || '',
  });

  res.status(201).json({
    success: true,
    message: 'Project created successfully.',
    data: project,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  if (req.body.title || req.body.slug) {
    project.slug = await createUniqueSlug(
      Project,
      req.body.slug || req.body.title,
      project._id
    );
  }

  const fields = [
    'title',
    'category',
    'clientName',
    'summary',
    'description',
    'challenge',
    'solution',
    'results',
    'techStack',
    'coverImage',
    'videoUrl',
    'galleryImages',
    'liveUrl',
    'repoUrl',
    'isFeatured',
    'order',
    'isPublished',
    'seoTitle',
    'seoDescription',
  ];

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      project[field] = req.body[field];
    }
  }

  await project.save();

  res.status(200).json({
    success: true,
    message: 'Project updated successfully.',
    data: project,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Project deleted successfully.',
  });
});

