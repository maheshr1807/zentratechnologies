import mongoose from 'mongoose';

const seoEntrySchema = new mongoose.Schema(
  {
    title: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    keywords: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const legalPageSchema = new mongoose.Schema(
  {
    title: { type: String, default: '', trim: true },
    lastUpdated: { type: String, default: '', trim: true },
    disclaimer: { type: String, default: '', trim: true },
    content: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const statItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const whyChooseUsItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    icon: { type: String, default: 'ShieldCheck', trim: true },
  },
  { _id: false }
);

const websiteSettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
      immutable: true,
    },
    companyName: {
      type: String,
      default: 'Zentra Technologies',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Innovation That Drives Growth.',
      trim: true,
    },
    logoUrl: {
      type: String,
      default: '/uploads/zentra-logo.jpg',
      trim: true,
    },
    hero: {
      badge: {
        type: String,
        default: 'Your Digital Growth Partner',
      },
      title: {
        type: String,
        default: 'Welcome to Zentra Technologies – Your Digital Growth Partner.',
      },
      subtitle: {
        type: String,
        default:
          'We transform ideas into powerful digital experiences through innovative website development, strategic digital marketing and creative AI-powered video solutions.',
      },
      primaryCtaText: { type: String, default: 'Get Started' },
      primaryCtaLink: { type: String, default: '/contact' },
      secondaryCtaText: { type: String, default: 'Explore Our Services' },
      secondaryCtaLink: { type: String, default: '/services' },
      heroImage: { type: String, default: '' },
    },
    companyIntro: {
      eyebrow: { type: String, default: 'Who We Are' },
      title: {
        type: String,
        default: 'Building, Strengthening & Growing Your Online Presence',
      },
      description: {
        type: String,
        default:
          'Zentra Technologies is a digital solutions agency dedicated to helping businesses build, strengthen and grow their online presence. We combine technology, creativity and marketing strategies to deliver affordable and effective digital solutions.',
      },
      stats: {
        type: [statItemSchema],
        default: [],
      },
    },
    about: {
      headline: {
        type: String,
        default: 'About Zentra Technologies',
      },
      story: {
        type: String,
        default:
          'Zentra Technologies is a digital solutions agency dedicated to helping businesses build, strengthen and grow their online presence.\n\nWe combine technology, creativity and marketing strategies to deliver affordable and effective digital solutions.',
      },
      mission: {
        type: String,
        default: 'Empower businesses with innovative digital solutions.',
      },
      vision: {
        type: String,
        default: 'Become a trusted technology partner for businesses worldwide.',
      },
      values: {
        type: [whyChooseUsItemSchema],
        default: [
          {
            title: 'Security by Design',
            description:
              'Every API, database model, and frontend flow is hardened against modern vulnerabilities from day one.',
            icon: 'ShieldCheck',
          },
          {
            title: 'Transparent Execution',
            description:
              'Weekly milestones, clean documentation, and clear communication across time zones.',
            icon: 'Compass',
          },
          {
            title: 'Outcome-Obsessed',
            description:
              'We measure success by your product velocity, conversion rates, and return on ad spend.',
            icon: 'TrendingUp',
          },
        ],
      },
    },
    whyChooseUs: {
      title: {
        type: String,
        default: 'Why Ambitious Teams Choose Zentra Technologies',
      },
      subtitle: {
        type: String,
        default:
          'Senior-led execution, clean codebases, and full-funnel growth expertise without agency bloat.',
      },
      items: {
        type: [whyChooseUsItemSchema],
        default: [
          {
            title: 'Full-Stack Mastery',
            description:
              'React, Node.js, Express, and MongoDB architectures engineered for speed, SEO, and scale.',
            icon: 'Layers',
          },
          {
            title: 'Security-First Engineering',
            description:
              'Hardened authentication, strict input validation, and OWASP-aligned backend practices.',
            icon: 'Lock',
          },
          {
            title: 'Conversion-Focused UI/UX',
            description:
              'Interfaces designed to earn trust instantly and guide visitors smoothly toward action.',
            icon: 'Sparkles',
          },
          {
            title: 'Global & India Delivery',
            description:
              'Flexible pricing in INR and USD with timezone-friendly collaboration across continents.',
            icon: 'Globe2',
          },
        ],
      },
    },
    ctaSection: {
      title: {
        type: String,
        default: 'Ready to Build Something Extraordinary?',
      },
      subtitle: {
        type: String,
        default:
          'Tell us about your product roadmap, redesign, or growth campaign. We respond within 24 business hours.',
      },
      buttonText: { type: String, default: 'Book a Free Discovery Call' },
      buttonLink: { type: String, default: '/contact' },
    },
    personalPortfolio: {
      enabled: { type: Boolean, default: true },
      badge: { type: String, default: 'Founder & Lead Engineer' },
      title: { type: String, default: 'Explore My Personal Portfolio' },
      description: {
        type: String,
        default:
          'Discover my individual full-stack builds, UI experiments, and technical background on my personal portfolio website.',
      },
      buttonText: { type: String, default: 'Visit Personal Portfolio' },
      url: { type: String, default: '' },
    },
    contact: {
      email: { type: String, default: 'contact.zentratechnologies@gmail.com' },
      phone: { type: String, default: '+91 99401 42475' },
      whatsapp: { type: String, default: '+91 99401 42475' },
      address: {
        type: String,
        default: '205/63 Narayana Pillai Street, Peramanur, Salem',
      },
      businessHours: {
        type: String,
        default: 'Mon - Sat: 10:00 AM - 7:30 PM IST',
      },
    },
    socialLinks: {
      linkedin: { type: String, default: 'https://linkedin.com' },
      instagram: { type: String, default: 'https://instagram.com' },
      twitter: { type: String, default: 'https://x.com' },
      github: { type: String, default: 'https://github.com' },
      youtube: { type: String, default: 'https://youtube.com' },
      facebook: { type: String, default: '' },
      dribbble: { type: String, default: '' },
    },
    seo: {
      home: { type: seoEntrySchema, default: () => ({}) },
      about: { type: seoEntrySchema, default: () => ({}) },
      services: { type: seoEntrySchema, default: () => ({}) },
      portfolio: { type: seoEntrySchema, default: () => ({}) },
      pricing: { type: seoEntrySchema, default: () => ({}) },
      testimonials: { type: seoEntrySchema, default: () => ({}) },
      blog: { type: seoEntrySchema, default: () => ({}) },
      contact: { type: seoEntrySchema, default: () => ({}) },
      privacyPolicy: { type: seoEntrySchema, default: () => ({}) },
      termsAndConditions: { type: seoEntrySchema, default: () => ({}) },
      copyrightPolicy: { type: seoEntrySchema, default: () => ({}) },
    },
    legalPages: {
      privacyPolicy: { type: legalPageSchema, default: () => ({}) },
      termsAndConditions: { type: legalPageSchema, default: () => ({}) },
      copyrightPolicy: { type: legalPageSchema, default: () => ({}) },
    },
  },
  { timestamps: true }
);

const WebsiteSettings = mongoose.model(
  'WebsiteSettings',
  websiteSettingsSchema
);

export default WebsiteSettings;

