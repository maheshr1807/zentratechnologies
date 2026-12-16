import WebsiteSettings from '../models/WebsiteSettings.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { defaultLegalPages, defaultSeo } from '../utils/defaultContent.js';

export const ensureSettingsDocument = async () => {
  let settings = await WebsiteSettings.findOne({ singletonKey: 'primary' });
  if (!settings) {
    settings = await WebsiteSettings.create({
      singletonKey: 'primary',
      seo: defaultSeo,
      legalPages: defaultLegalPages,
    });
  }
  return settings;
};

export const getPublicSettings = asyncHandler(async (_req, res) => {
  const settings = await ensureSettingsDocument();
  res.status(200).json({
    success: true,
    data: settings,
  });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const settings = await ensureSettingsDocument();

  const allowedSections = [
    'companyName',
    'tagline',
    'logoUrl',
    'hero',
    'companyIntro',
    'about',
    'whyChooseUs',
    'ctaSection',
    'personalPortfolio',
    'contact',
    'socialLinks',
    'seo',
    'legalPages',
  ];

  for (const section of allowedSections) {
    if (req.body[section] !== undefined) {
      if (
        typeof req.body[section] === 'object' &&
        !Array.isArray(req.body[section]) &&
        req.body[section] !== null &&
        typeof settings[section] === 'object' &&
        settings[section] !== null
      ) {
        const currentObj =
          typeof settings[section].toObject === 'function'
            ? settings[section].toObject()
            : settings[section];
        settings[section] = {
          ...currentObj,
          ...req.body[section],
        };
      } else {
        settings[section] = req.body[section];
      }
    }
  }

  settings.markModified('hero');
  settings.markModified('companyIntro');
  settings.markModified('about');
  settings.markModified('whyChooseUs');
  settings.markModified('ctaSection');
  settings.markModified('personalPortfolio');
  settings.markModified('contact');
  settings.markModified('socialLinks');
  settings.markModified('seo');
  settings.markModified('legalPages');

  await settings.save();

  res.status(200).json({
    success: true,
    message: 'Website settings updated successfully.',
    data: settings,
  });
});

