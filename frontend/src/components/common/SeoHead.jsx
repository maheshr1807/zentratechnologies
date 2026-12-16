import { useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext';

const updateMetaTag = (name, content) => {
  if (!content) return;
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export default function SeoHead({ pageKey, title, description, keywords }) {
  const { settings } = useSettings();
  const cmsSeo = pageKey ? settings?.seo?.[pageKey] : null;

  const finalTitle =
    title ||
    cmsSeo?.title ||
    `${settings?.companyName || 'Zentra Technologies'} | ${settings?.tagline || 'Innovation That Drives Growth.'}`;

  const finalDescription =
    description ||
    cmsSeo?.description ||
    'Zentra Technologies is a software engineering and digital growth agency serving Indian and international clients.';

  const finalKeywords = keywords || cmsSeo?.keywords || '';

  useEffect(() => {
    document.title = finalTitle;
    updateMetaTag('description', finalDescription);
    if (finalKeywords) {
      updateMetaTag('keywords', finalKeywords);
    }
  }, [finalTitle, finalDescription, finalKeywords]);

  return null;
}

