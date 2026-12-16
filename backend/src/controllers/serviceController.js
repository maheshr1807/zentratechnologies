import Service from '../models/Service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createUniqueSlug } from '../utils/slugify.js';

export const getPublicServices = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  if (req.query.featured === 'true') {
    filter.isFeatured = true;
  }

  const services = await Service.find(filter).sort({ order: 1, createdAt: -1 });
  res.status(200).json({
    success: true,
    data: services,
  });
});

export const getAdminServices = asyncHandler(async (_req, res) => {
  const services = await Service.find().sort({ order: 1, createdAt: -1 });
  res.status(200).json({
    success: true,
    data: services,
  });
});

export const getServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({
    slug: req.params.slug,
    isActive: true,
  });
  if (!service) {
    throw new ApiError(404, 'Service not found.');
  }
  res.status(200).json({
    success: true,
    data: service,
  });
});

export const createService = asyncHandler(async (req, res) => {
  const slug = await createUniqueSlug(Service, req.body.slug || req.body.title);
  const service = await Service.create({
    title: req.body.title,
    slug,
    shortDescription: req.body.shortDescription,
    description: req.body.description,
    icon: req.body.icon || 'Code2',
    image: req.body.image || '',
    features: Array.isArray(req.body.features) ? req.body.features : [],
    deliverables: Array.isArray(req.body.deliverables)
      ? req.body.deliverables
      : [],
    startingPriceINR: req.body.startingPriceINR || '',
    startingPriceUSD: req.body.startingPriceUSD || '',
    isFeatured: Boolean(req.body.isFeatured),
    order: Number(req.body.order) || 0,
    isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
    seoTitle: req.body.seoTitle || '',
    seoDescription: req.body.seoDescription || '',
  });

  res.status(201).json({
    success: true,
    message: 'Service created successfully.',
    data: service,
  });
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    throw new ApiError(404, 'Service not found.');
  }

  if (req.body.title || req.body.slug) {
    service.slug = await createUniqueSlug(
      Service,
      req.body.slug || req.body.title,
      service._id
    );
  }

  const fields = [
    'title',
    'shortDescription',
    'description',
    'icon',
    'image',
    'features',
    'deliverables',
    'startingPriceINR',
    'startingPriceUSD',
    'isFeatured',
    'order',
    'isActive',
    'seoTitle',
    'seoDescription',
  ];

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      service[field] = req.body[field];
    }
  }

  await service.save();

  res.status(200).json({
    success: true,
    message: 'Service updated successfully.',
    data: service,
  });
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) {
    throw new ApiError(404, 'Service not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Service deleted successfully.',
  });
});

