import Testimonial from '../models/Testimonial.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getPublicTestimonials = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };
  if (req.query.featured === 'true') {
    filter.isFeatured = true;
  }
  const testimonials = await Testimonial.find(filter).sort({
    order: 1,
    createdAt: -1,
  });
  res.status(200).json({
    success: true,
    data: testimonials,
  });
});

export const getAdminTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find().sort({
    order: 1,
    createdAt: -1,
  });
  res.status(200).json({
    success: true,
    data: testimonials,
  });
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create({
    clientName: req.body.clientName,
    role: req.body.role,
    company: req.body.company || '',
    country: req.body.country || 'India',
    avatar: req.body.avatar || '',
    quote: req.body.quote,
    rating: Number(req.body.rating) || 5,
    projectTitle: req.body.projectTitle || '',
    isFeatured:
      req.body.isFeatured !== undefined ? Boolean(req.body.isFeatured) : true,
    isPublished:
      req.body.isPublished !== undefined ? Boolean(req.body.isPublished) : true,
    order: Number(req.body.order) || 0,
  });

  res.status(201).json({
    success: true,
    message: 'Testimonial created successfully.',
    data: testimonial,
  });
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  const fields = [
    'clientName',
    'role',
    'company',
    'country',
    'avatar',
    'quote',
    'rating',
    'projectTitle',
    'isFeatured',
    'isPublished',
    'order',
  ];

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      testimonial[field] = req.body[field];
    }
  }

  await testimonial.save();

  res.status(200).json({
    success: true,
    message: 'Testimonial updated successfully.',
    data: testimonial,
  });
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Testimonial deleted successfully.',
  });
});

