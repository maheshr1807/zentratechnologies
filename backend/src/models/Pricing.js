import mongoose from 'mongoose';

const pricingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Plan name is required'],
      trim: true,
      maxlength: 100,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
    },
    priceINR: {
      type: Number,
      required: [true, 'INR price is required'],
      min: 0,
    },
    priceUSD: {
      type: Number,
      required: [true, 'USD price is required'],
      min: 0,
    },
    billingCycle: {
      type: String,
      enum: ['one-time', 'monthly', 'quarterly', 'custom'],
      default: 'one-time',
    },
    badge: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Plan description is required'],
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    ctaText: {
      type: String,
      default: 'Get Started',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

pricingSchema.index({ isActive: 1, order: 1 });

const Pricing = mongoose.model('Pricing', pricingSchema);

export default Pricing;

