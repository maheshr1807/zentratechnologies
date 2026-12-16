import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 140,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    clientName: {
      type: String,
      default: 'Confidential Client',
      trim: true,
    },
    summary: {
      type: String,
      required: [true, 'Project summary is required'],
      trim: true,
      maxlength: 350,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    challenge: {
      type: String,
      default: '',
      trim: true,
    },
    solution: {
      type: String,
      default: '',
      trim: true,
    },
    results: {
      type: [String],
      default: [],
    },
    techStack: {
      type: [String],
      default: [],
    },
    coverImage: {
      type: String,
      default: '',
      trim: true,
    },
    videoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    galleryImages: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
    },
    repoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    seoTitle: {
      type: String,
      default: '',
      trim: true,
    },
    seoDescription: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

projectSchema.index({ isPublished: 1, isFeatured: -1, order: 1 });

const Project = mongoose.model('Project', projectSchema);

export default Project;

