import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Valid email is required'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    company: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    service: {
      type: String,
      required: [true, 'Service selection is required'],
      trim: true,
      maxlength: 120,
    },
    budget: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: 3000,
    },
    status: {
      type: String,
      enum: ['new', 'in-review', 'replied', 'archived'],
      default: 'new',
    },
    adminNotes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 2000,
    },
    ipAddress: {
      type: String,
      default: '',
      select: false,
    },
    userAgent: {
      type: String,
      default: '',
      select: false,
    },
  },
  { timestamps: true }
);

enquirySchema.index({ status: 1, createdAt: -1 });

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;

