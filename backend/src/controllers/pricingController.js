import Pricing from '../models/Pricing.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createUniqueSlug } from '../utils/slugify.js';

export const getPublicPricing = asyncHandler(async (_req, res) => {
  const plans = await Pricing.find({ isActive: true }).sort({
    order: 1,
    createdAt: -1,
  });
  res.status(200).json({
    success: true,
    data: plans,
  });
});

export const getAdminPricing = asyncHandler(async (_req, res) => {
  const plans = await Pricing.find().sort({ order: 1, createdAt: -1 });
  res.status(200).json({
    success: true,
    data: plans,
  });
});

export const createPricingPlan = asyncHandler(async (req, res) => {
  const slug = await createUniqueSlug(Pricing, req.body.slug || req.body.name);
  const plan = await Pricing.create({
    name: req.body.name,
    slug,
    subtitle: req.body.subtitle || '',
    priceINR: Number(req.body.priceINR),
    priceUSD: Number(req.body.priceUSD),
    billingCycle: req.body.billingCycle || 'one-time',
    badge: req.body.badge || '',
    description: req.body.description,
    features: Array.isArray(req.body.features) ? req.body.features : [],
    isPopular: Boolean(req.body.isPopular),
    ctaText: req.body.ctaText || 'Get Started',
    order: Number(req.body.order) || 0,
    isActive: req.body.isActive !== undefined ? Boolean(req.body.isActive) : true,
  });

  res.status(201).json({
    success: true,
    message: 'Pricing plan created successfully.',
    data: plan,
  });
});

export const updatePricingPlan = asyncHandler(async (req, res) => {
  const plan = await Pricing.findById(req.params.id);
  if (!plan) {
    throw new ApiError(404, 'Pricing plan not found.');
  }

  if (req.body.name || req.body.slug) {
    plan.slug = await createUniqueSlug(
      Pricing,
      req.body.slug || req.body.name,
      plan._id
    );
  }

  const fields = [
    'name',
    'subtitle',
    'priceINR',
    'priceUSD',
    'billingCycle',
    'badge',
    'description',
    'features',
    'isPopular',
    'ctaText',
    'order',
    'isActive',
  ];

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      plan[field] = req.body[field];
    }
  }

  await plan.save();

  res.status(200).json({
    success: true,
    message: 'Pricing plan updated successfully.',
    data: plan,
  });
});

export const deletePricingPlan = asyncHandler(async (req, res) => {
  const plan = await Pricing.findByIdAndDelete(req.params.id);
  if (!plan) {
    throw new ApiError(404, 'Pricing plan not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Pricing plan deleted successfully.',
  });
});

