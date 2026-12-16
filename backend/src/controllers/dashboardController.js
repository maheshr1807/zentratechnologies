import Blog from '../models/Blog.js';
import Enquiry from '../models/Enquiry.js';
import Media from '../models/Media.js';
import Pricing from '../models/Pricing.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import Testimonial from '../models/Testimonial.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardAnalytics = asyncHandler(async (_req, res) => {
  const [
    servicesCount,
    activeServicesCount,
    projectsCount,
    publishedProjectsCount,
    pricingCount,
    testimonialsCount,
    blogsCount,
    publishedBlogsCount,
    mediaCount,
    totalEnquiries,
    newEnquiries,
    inReviewEnquiries,
    repliedEnquiries,
    recentEnquiries,
    serviceCategoryAgg,
  ] = await Promise.all([
    Service.countDocuments(),
    Service.countDocuments({ isActive: true }),
    Project.countDocuments(),
    Project.countDocuments({ isPublished: true }),
    Pricing.countDocuments(),
    Testimonial.countDocuments(),
    Blog.countDocuments(),
    Blog.countDocuments({ isPublished: true }),
    Media.countDocuments(),
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: 'new' }),
    Enquiry.countDocuments({ status: 'in-review' }),
    Enquiry.countDocuments({ status: 'replied' }),
    Enquiry.find().sort({ createdAt: -1 }).limit(6),
    Enquiry.aggregate([
      { $group: { _id: '$service', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
  ]);

  res.status(200).json({
    success: true,
    data: {
      counts: {
        services: servicesCount,
        activeServices: activeServicesCount,
        projects: projectsCount,
        publishedProjects: publishedProjectsCount,
        pricing: pricingCount,
        testimonials: testimonialsCount,
        blogs: blogsCount,
        publishedBlogs: publishedBlogsCount,
        media: mediaCount,
        totalEnquiries,
        newEnquiries,
        inReviewEnquiries,
        repliedEnquiries,
      },
      recentEnquiries,
      enquiriesByService: serviceCategoryAgg.map((item) => ({
        service: item._id || 'Other',
        count: item.count,
      })),
    },
  });
});

