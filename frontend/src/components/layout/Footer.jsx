import { Link } from 'react-router-dom';
import {
  Clock,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const { settings } = useSettings();
  const contact = settings?.contact || {};
  const socials = settings?.socialLinks || {};

  const socialItems = [
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, url: socials.linkedin },
    { key: 'instagram', label: 'Instagram', icon: Instagram, url: socials.instagram },
    { key: 'twitter', label: 'X / Twitter', icon: Twitter, url: socials.twitter },
    { key: 'github', label: 'GitHub', icon: Github, url: socials.github },
    { key: 'youtube', label: 'YouTube', icon: Youtube, url: socials.youtube },
    { key: 'dribbble', label: 'Dribbble', icon: Globe, url: socials.dribbble },
  ].filter((item) => item.url);

  return (
    <footer className="bg-[#050914] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo
              logoUrl={settings?.logoUrl}
              companyName={settings?.companyName || 'Zentra Technologies'}
              tagline={settings?.tagline || 'Innovation That Drives Growth.'}
              dark
              showTagline
            />
            <p className="text-sm leading-relaxed text-slate-400">
              Full-stack software engineering, conversion-driven UI/UX, Meta Ads
              management, video editing, and digital growth systems for ambitious
              Indian and global businesses.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {socialItems.map(({ key, label, icon: Icon, url }) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#0052FF] hover:bg-[#0052FF] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition hover:text-white">
                  Portfolio &amp; Projects
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="transition hover:text-white">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="transition hover:text-white">
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Legal &amp; Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="transition hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/copyright-policy"
                  className="transition hover:text-white"
                >
                  Copyright Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Start a Project
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/login"
                  className="text-slate-400 transition hover:text-white"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8FF]" />
                <a
                  href={`mailto:${contact.email || 'contact.zentratechnologies@gmail.com'}`}
                  className="break-all transition hover:text-white"
                >
                  {contact.email || 'contact.zentratechnologies@gmail.com'}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" />
                <span>{contact.phone || '+91 99401 42475'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8FF]" />
                <span>
                  {contact.address ||
                    '205/63 Narayana Pillai Street, Peramanur, Salem'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" />
                <span>
                  {contact.businessHours || 'Mon - Sat: 10:00 AM - 7:30 PM IST'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{' '}
            {settings?.companyName || 'Zentra Technologies'}. All rights
            reserved.
          </p>
          <p>{settings?.tagline || 'Innovation That Drives Growth.'}</p>
        </div>
      </div>
    </footer>
  );
}

