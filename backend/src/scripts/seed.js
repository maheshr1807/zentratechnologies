import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import env from '../config/env.js';
import Admin from '../models/Admin.js';
import Blog from '../models/Blog.js';
import Pricing from '../models/Pricing.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import Testimonial from '../models/Testimonial.js';
import WebsiteSettings from '../models/WebsiteSettings.js';
import { defaultLegalPages, defaultSeo } from '../utils/defaultContent.js';

const seedAdmin = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const adminName = (process.env.ADMIN_NAME || 'Zentra Administrator').trim();

  if (!adminEmail || !adminPassword) {
    throw new Error(
      'ADMIN_EMAIL and ADMIN_PASSWORD must be configured in backend/.env before running the seed script.'
    );
  }

  if (adminPassword.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters long.');
  }

  const shouldUpdateAdmin = process.argv.includes('--update-admin');
  const existingAdmin = await Admin.findOne({ role: 'admin' });
  if (existingAdmin) {
    if (!shouldUpdateAdmin) {
      console.log(`Admin already exists (${existingAdmin.email}). Skipping admin creation.`);
      return;
    }
    const salt = await bcrypt.genSalt(12);
    existingAdmin.name = adminName;
    existingAdmin.email = adminEmail;
    existingAdmin.passwordHash = await bcrypt.hash(adminPassword, salt);
    existingAdmin.failedLoginAttempts = 0;
    existingAdmin.lockUntil = undefined;
    existingAdmin.resetPasswordTokenHash = undefined;
    existingAdmin.resetPasswordExpires = undefined;
    await existingAdmin.save();
    console.log(`Updated existing admin from .env: ${adminEmail}`);
    return;
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(adminPassword, salt);

  await Admin.create({
    name: adminName,
    email: adminEmail,
    passwordHash,
    role: 'admin',
  });
  console.log(`Seeded single authorized admin: ${adminEmail}`);
};

const CORE_SERVICES = [
  {
    title: 'Website Development',
    slug: 'website-development',
    shortDescription:
      'High-speed, responsive websites and custom full-stack web applications built for business credibility and conversion.',
    description:
      'We design and engineer modern websites tailored to your brand and growth goals—from corporate and informational websites to high-converting landing pages, online stores, and full-stack custom web applications.',
    icon: 'Globe',
    features: [
      'Full-Stack Website Development',
      'Business & Corporate Websites',
      'Informational Websites',
      'Portfolio & Landing Page Development',
      'E-commerce Website Development',
      'Custom Web Applications',
    ],
    deliverables: [
      'Responsive desktop & mobile UI',
      'On-page SEO & speed optimization',
      'Admin CMS & enquiry integration',
      'Production deployment & SSL setup',
    ],
    startingPriceINR: '₹24,999',
    startingPriceUSD: '$399',
    isFeatured: true,
    order: 1,
    isActive: true,
  },
  {
    title: 'Meta Ads Management',
    slug: 'meta-ads-management',
    shortDescription:
      'ROI-focused Facebook and Instagram advertising campaigns built for qualified lead generation and brand growth.',
    description:
      'We plan, launch, and continuously optimize Meta Ads funnels across Facebook and Instagram—combining laser-focused audience targeting, compelling ad creatives, and conversion tracking to maximize return on ad spend.',
    icon: 'Megaphone',
    features: [
      'Facebook & Instagram Ads',
      'Paid Advertising Campaigns',
      'Lead Generation',
      'Brand Awareness Campaigns',
      'Audience Targeting',
      'Ad Performance Optimization',
    ],
    deliverables: [
      'Campaign strategy & funnel setup',
      'Meta Pixel & Conversions API tracking',
      'Audience & creative A/B testing',
      'Weekly ROAS & lead KPI reports',
    ],
    startingPriceINR: '₹18,000/mo',
    startingPriceUSD: '$299/mo',
    isFeatured: true,
    order: 2,
    isActive: true,
  },
  {
    title: 'AI Video Editing & Brand Promotion',
    slug: 'ai-video-editing-and-brand-promotion',
    shortDescription:
      'Scroll-stopping AI-powered video edits, business ads, Reels, and YouTube Shorts engineered to promote your brand.',
    description:
      'Turn attention into action with high-retention promotional videos crafted using modern AI-powered editing workflows, dynamic motion captions, product storytelling, and social-first pacing.',
    icon: 'Film',
    features: [
      'AI-Powered Video Editing',
      'Promotional Video Creation',
      'Business Advertisement Videos',
      'Instagram Reels & YouTube Shorts',
      'Product & Service Promotions',
      'Social Media Brand Promotion',
    ],
    deliverables: [
      'Mastered HD/4K vertical & widescreen exports',
      'Kinetic captions, hooks & sound design',
      'Ad-ready promotional variations',
      'Brand-consistent visual templates',
    ],
    startingPriceINR: '₹14,999/mo',
    startingPriceUSD: '$249/mo',
    isFeatured: true,
    order: 3,
    isActive: true,
  },
];

const seedServices = async () => {
  const shouldSyncServices = process.argv.includes('--sync-services');
  const count = await Service.countDocuments();
  if (count > 0 && !shouldSyncServices) {
    console.log(`Services already seeded (${count}). Skipping.`);
    return;
  }

  if (shouldSyncServices) {
    await Service.deleteMany({});
  }

  await Service.insertMany(CORE_SERVICES);
  console.log(`Seeded ${CORE_SERVICES.length} core Zentra Technologies services.`);
};

const seedProjects = async () => {
  const count = await Project.countDocuments();
  if (count > 0) {
    console.log(`Projects already seeded (${count}). Skipping.`);
    return;
  }

  await Project.insertMany([
    {
      title: 'FinPulse SaaS Analytics Suite',
      slug: 'finpulse-saas-analytics-suite',
      category: 'Full Stack Development',
      clientName: 'FinPulse Technologies (Bengaluru)',
      summary:
        'Multi-tenant B2B revenue analytics platform with role-based permissions, real-time webhook ingestion, and executive reporting.',
      description:
        'FinPulse needed a secure, responsive web application capable of ingesting Stripe and Razorpay billing events and rendering real-time cohort analytics for over 3,000 B2B finance teams.',
      challenge:
        'Legacy spreadsheets caused reporting delays of 48+ hours and lacked strict tenant isolation.',
      solution:
        'Engineered a modular React + Node.js + MongoDB architecture with JWT/HTTP-only sessions, aggregated pipeline queries, and an intuitive Midnight Navy executive dashboard.',
      results: [
        '68% faster monthly financial close for pilot customers',
        'Zero security findings during external penetration review',
        '99.96% API uptime over 12 months',
      ],
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
      liveUrl: 'https://zentratechnologies.com',
      isFeatured: true,
      order: 1,
      isPublished: true,
    },
    {
      title: 'Veloce D2C Growth & Meta Funnel',
      slug: 'veloce-d2c-growth-meta-funnel',
      category: 'Meta Ads & Video',
      clientName: 'Veloce Lifestyle (Mumbai & Dubai)',
      summary:
        'Full-funnel Meta Ads architecture paired with high-retention UGC video creatives and custom checkout landing pages.',
      description:
        'We rebuilt Veloce’s paid acquisition engine across India and the UAE by pairing rapid hook-tested video ads with lightning-fast React landing experiences.',
      challenge:
        'Rising acquisition costs and creative fatigue had pushed blended ROAS below 1.6x.',
      solution:
        'Deployed Conversions API tracking, 18 modular video ad variations, and dedicated offer pages tailored to mobile shoppers.',
      results: [
        '3.8x blended ROAS within 60 days',
        '41% reduction in cost per purchase',
        '2.4x increase in landing page conversion rate',
      ],
      techStack: ['Meta Conversions API', 'Motion Editing', 'React', 'CRO'],
      isFeatured: true,
      order: 2,
      isPublished: true,
    },
    {
      title: 'MedAxis Telehealth Portal & UI System',
      slug: 'medaxis-telehealth-portal',
      category: 'UI/UX Design',
      clientName: 'MedAxis Clinics (UK & India)',
      summary:
        'Patient booking portal, clinician schedule workspace, and accessible cross-platform design system.',
      description:
        'Designed and developed a unified appointment scheduling and digital prescription experience serving clinics across London and Hyderabad.',
      challenge:
        'High drop-off during mobile appointment booking due to cluttered multi-step forms.',
      solution:
        'Conducted usability sessions and introduced a guided 3-step booking flow with clear visual hierarchy and WCAG-AA contrast.',
      results: [
        '52% increase in completed mobile bookings',
        '4.9/5 patient usability rating post-launch',
      ],
      techStack: ['Figma', 'React', 'Tailwind CSS', 'Node.js'],
      isFeatured: true,
      order: 3,
      isPublished: true,
    },
  ]);
  console.log('Seeded featured portfolio projects.');
};

const CORE_PRICING = [
  {
    name: 'Digital Starter',
    slug: 'digital-starter',
    subtitle: 'Starter Package — Launch your business online fast',
    priceINR: 5999,
    priceUSD: 79,
    billingCycle: 'one-time',
    badge: 'Starter Package',
    description:
      'Ideal for new businesses and local brands looking to establish a clean, mobile-ready online presence.',
    features: [
      'Basic business website',
      'Responsive mobile design',
      'Basic SEO setup',
      'Contact form',
    ],
    isPopular: false,
    ctaText: 'Choose Digital Starter',
    order: 1,
    isActive: true,
  },
  {
    name: 'Business Growth',
    slug: 'business-growth',
    subtitle: 'Popular Package — Website + Meta Ads + Reels bundle',
    priceINR: 9999,
    priceUSD: 129,
    billingCycle: 'one-time',
    badge: 'Popular Package',
    description:
      'Combine a professional website with Meta Ads setup and promotional reels to generate leads immediately.',
    features: [
      'Professional business website',
      'Meta Ads campaign setup',
      '2 promotional reels',
      'Basic social media strategy',
    ],
    isPopular: true,
    ctaText: 'Choose Business Growth',
    order: 2,
    isActive: true,
  },
  {
    name: 'Brand Accelerator',
    slug: 'brand-accelerator',
    subtitle: 'Premium Package — Full launch, Ads & AI video suite',
    priceINR: 19999,
    priceUSD: 249,
    billingCycle: 'one-time',
    badge: 'Premium Package',
    description:
      'Our all-in-one growth bundle combining website development, first-month Meta Ads management, and 5 AI promotional videos.',
    features: [
      'Professional website',
      'Meta Ads management (first month)',
      '5 AI promotional videos',
      'Brand promotion strategy',
      'Basic SEO setup',
    ],
    isPopular: false,
    ctaText: 'Choose Brand Accelerator',
    order: 3,
    isActive: true,
  },
];

const seedPricing = async () => {
  const shouldSyncPricing = process.argv.includes('--sync-pricing');
  const count = await Pricing.countDocuments();
  if (count > 0 && !shouldSyncPricing) {
    console.log(`Pricing plans already seeded (${count}). Skipping.`);
    return;
  }

  if (shouldSyncPricing) {
    await Pricing.deleteMany({});
  }

  await Pricing.insertMany(CORE_PRICING);
  console.log(`Seeded ${CORE_PRICING.length} pricing plans.`);
};

const seedTestimonials = async () => {
  const count = await Testimonial.countDocuments();
  if (count > 0) {
    console.log(`Testimonials already seeded (${count}). Skipping.`);
    return;
  }

  await Testimonial.insertMany([
    {
      clientName: 'Aarav Mehta',
      role: 'Co-Founder & CTO',
      company: 'FinPulse Technologies',
      country: 'India',
      quote:
        'Zentra Technologies delivered our entire SaaS analytics portal ahead of schedule. Their code structure, API security practices, and UI attention to detail felt like having an in-house principal team.',
      rating: 5,
      projectTitle: 'FinPulse SaaS Analytics Suite',
      isFeatured: true,
      isPublished: true,
      order: 1,
    },
    {
      clientName: 'Sarah Al-Mansoor',
      role: 'Head of Growth',
      company: 'Veloce Lifestyle',
      country: 'UAE',
      quote:
        'Pairing Zentra’s video editing with their Meta Ads funnel completely turned around our acquisition economics. We scaled spend while cutting cost per purchase by over 40%.',
      rating: 5,
      projectTitle: 'Veloce D2C Growth Funnel',
      isFeatured: true,
      isPublished: true,
      order: 2,
    },
    {
      clientName: 'Daniel Mercer',
      role: 'Product Director',
      company: 'MedAxis Clinics',
      country: 'United Kingdom',
      quote:
        'From Figma prototypes to final React deployment, communication was effortless across time zones. Our patient booking completion rate jumped within the first week.',
      rating: 5,
      projectTitle: 'MedAxis Telehealth Portal',
      isFeatured: true,
      isPublished: true,
      order: 3,
    },
  ]);
  console.log('Seeded client testimonials.');
};

const seedBlogs = async () => {
  const count = await Blog.countDocuments();
  if (count > 0) {
    console.log(`Blogs already seeded (${count}). Skipping.`);
    return;
  }

  await Blog.insertMany([
    {
      title: 'Why Security-First Architecture Matters for Early-Stage SaaS',
      slug: 'security-first-architecture-for-early-stage-saas',
      excerpt:
        'Practical authentication, cookie, and input validation patterns every startup should ship before onboarding its first enterprise customer.',
      content: `Shipping fast does not mean shipping fragile code. When startups delay basic security hygiene—like HTTP-only authentication cookies, strict input sanitization, and login rate limiting—remediation later costs five times as much.

### 1. Keep Session Tokens Out of localStorage
Storing JWTs in browser localStorage exposes sessions to any third-party script or XSS flaw. Using HTTP-only, SameSite cookies ensures JavaScript cannot read authentication tokens directly.

### 2. Enforce Server-Side Authorization Everywhere
Client-side route guards improve UX, but true protection always lives on the backend middleware. Every administrative endpoint must verify session integrity and role permissions independently.

### 3. Validate & Sanitize Every Payload
Treat every query parameter, body field, and file upload as untrusted. Strip MongoDB operator keys, enforce size limits, and return clean error messages without exposing stack traces.`,
      category: 'Engineering & Security',
      tags: ['Node.js', 'Security', 'SaaS', 'MongoDB'],
      authorName: 'Zentra Engineering Desk',
      readTime: '4 min read',
      isPublished: true,
    },
    {
      title: 'The 2026 Meta Ads + High-Retention Video Playbook for Service & D2C Brands',
      slug: 'meta-ads-high-retention-video-playbook',
      excerpt:
        'How combining 3-second visual hooks, Conversions API accuracy, and fast landing pages unlocks predictable ROAS.',
      content: `Creative quality is now the primary targeting lever on Meta Ads. Algorithms optimize rapidly when fed clean conversion signals and thumb-stopping video hooks.

### Hook Within the First 3 Seconds
Lead with the transformation or sharpest customer pain point using bold kinetic typography and clean pacing.

### Pair Ads With Purpose-Built Landing Pages
Sending paid clicks to a slow generic homepage wastes budget. Dedicated offer pages with social proof and friction-free forms routinely double conversion rates.`,
      category: 'Digital Growth',
      tags: ['Meta Ads', 'Video Editing', 'ROAS', 'CRO'],
      authorName: 'Zentra Growth Team',
      readTime: '5 min read',
      isPublished: true,
    },
  ]);
  console.log('Seeded initial blog posts.');
};

const seedSettings = async () => {
  const existing = await WebsiteSettings.findOne({ singletonKey: 'primary' });
  if (existing) {
    console.log('WebsiteSettings already exists. Skipping.');
    return;
  }

  await WebsiteSettings.create({
    singletonKey: 'primary',
    seo: defaultSeo,
    legalPages: defaultLegalPages,
  });
  console.log('Seeded default WebsiteSettings, SEO, and Legal Pages.');
};

const runSeed = async () => {
  try {
    await connectDB(env.mongodbUri);
    await seedAdmin();
    await seedSettings();
    await seedServices();
    await seedProjects();
    await seedPricing();
    await seedTestimonials();
    await seedBlogs();
    console.log('Database seeding complete.');
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

runSeed();

