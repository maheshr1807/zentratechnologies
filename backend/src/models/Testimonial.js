import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: 100,
    },
    role: {
      type: String,
      required: [true, 'Client role is required'],
      trim: true,
      maxlength: 100,
    },
    company: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    country: {
      type: String,
      default: 'India',
      trim: true,
    },
    avatar: {
      type: String,
      default: '',
      trim: true,
    },
    quote: {
      type: String,
      required: [true, 'Testimonial quote is required'],
      trim: true,
      maxlength: 1200,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    projectTitle: {
      type: String,
      default: '',
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

testimonialSchema.index({ isPublished: 1, isFeatured: -1, order: 1 });

const Testimonial = mongoose.model('Testimonial', testimonialSchema);

export default Testimonial;

