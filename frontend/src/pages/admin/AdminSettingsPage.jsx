import { useEffect, useState } from 'react';
import { CheckCircle2, KeyRound, Save } from 'lucide-react';
import ImagePickerField from '../../components/admin/ImagePickerField';
import SeoHead from '../../components/common/SeoHead';
import { useSettings } from '../../context/SettingsContext';
import { api } from '../../services/api';

const TABS = [
  { id: 'content', label: 'Website Content' },
  { id: 'contact', label: 'Contact & Socials' },
  { id: 'seo', label: 'SEO Manager' },
  { id: 'legal', label: 'Legal Policies' },
  { id: 'security', label: 'Security & Password' },
];

const SEO_PAGE_KEYS = [
  { key: 'home', label: 'Home Page' },
  { key: 'about', label: 'About Us' },
  { key: 'services', label: 'Services' },
  { key: 'portfolio', label: 'Portfolio / Projects' },
  { key: 'pricing', label: 'Pricing' },
  { key: 'testimonials', label: 'Testimonials' },
  { key: 'contact', label: 'Contact Us' },
  { key: 'privacyPolicy', label: 'Privacy Policy' },
  { key: 'termsAndConditions', label: 'Terms & Conditions' },
  { key: 'copyrightPolicy', label: 'Copyright Policy' },
];

export default function AdminSettingsPage() {
  const { settings, refreshSettings } = useSettings();
  const [activeTab, setActiveTab] = useState('content');
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (settings) {
      setDraft(JSON.parse(JSON.stringify(settings)));
    }
  }, [settings]);

  const updateNested = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  };

  const updateSeoField = (pageKey, field, value) => {
    setDraft((prev) => ({
      ...prev,
      seo: {
        ...(prev.seo || {}),
        [pageKey]: {
          ...(prev.seo?.[pageKey] || {}),
          [field]: value,
        },
      },
    }));
  };

  const updateLegalField = (legalKey, field, value) => {
    setDraft((prev) => ({
      ...prev,
      legalPages: {
        ...(prev.legalPages || {}),
        [legalKey]: {
          ...(prev.legalPages?.[legalKey] || {}),
          [field]: value,
        },
      },
    }));
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      await api.updateSettings({
        companyName: draft.companyName,
        tagline: draft.tagline,
        logoUrl: draft.logoUrl,
        hero: draft.hero,
        companyIntro: draft.companyIntro,
        about: draft.about,
        whyChooseUs: draft.whyChooseUs,
        ctaSection: draft.ctaSection,
        contact: draft.contact,
        socialLinks: draft.socialLinks,
        seo: draft.seo,
        legalPages: draft.legalPages,
      });
      await refreshSettings();
      setMessage('Website settings saved and published live.');
    } catch (err) {
      setError(err.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setSaving(true);
    try {
      const res = await api.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setMessage(res.message || 'Password updated successfully.');
      setPasswords({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (err) {
      setError(err.message || 'Failed to update password.');
    } finally {
      setSaving(false);
    }
  };

  if (!draft) {
    return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  }

  return (
    <>
      <SeoHead title="CMS, SEO & Legal Settings | Zentra Admin" />
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#050914]">
            Website Content, SEO &amp; Governance
          </h1>
          <p className="text-sm text-slate-600">
            Manage copy, contact info, social links, SEO titles/descriptions,
            legal policies, and admin password.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setMessage('');
                setError('');
              }}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-[#050914] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0052FF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}

        {activeTab === 'security' ? (
          <form
            onSubmit={handleChangePassword}
            className="max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-bold text-[#050914]">
              Change Administrator Password
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Current Password *
              </label>
              <input
                type="password"
                required
                value={passwords.currentPassword}
                onChange={(e) =>
                  setPasswords({ ...passwords, currentPassword: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                New Password (min 8 characters) *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={passwords.newPassword}
                onChange={(e) =>
                  setPasswords({ ...passwords, newPassword: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Confirm New Password *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={passwords.confirmPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    confirmPassword: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#050914] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0052FF] disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" />
              {saving ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            {activeTab === 'content' && (
              <div className="space-y-6">
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-[#050914]">
                    Brand Identity
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={draft.companyName || ''}
                        onChange={(e) =>
                          setDraft({ ...draft, companyName: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Tagline
                      </label>
                      <input
                        type="text"
                        value={draft.tagline || ''}
                        onChange={(e) =>
                          setDraft({ ...draft, tagline: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <ImagePickerField
                    label="Custom Brand Logo (Optional)"
                    value={draft.logoUrl || ''}
                    onChange={(url) => setDraft({ ...draft, logoUrl: url })}
                  />
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-[#050914]">
                    Home Hero Section
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Hero Badge
                      </label>
                      <input
                        type="text"
                        value={draft.hero?.badge || ''}
                        onChange={(e) =>
                          updateNested('hero', 'badge', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Primary CTA Text
                      </label>
                      <input
                        type="text"
                        value={draft.hero?.primaryCtaText || ''}
                        onChange={(e) =>
                          updateNested('hero', 'primaryCtaText', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-600">
                      Hero Headline
                    </label>
                    <input
                      type="text"
                      value={draft.hero?.title || ''}
                      onChange={(e) =>
                        updateNested('hero', 'title', e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-600">
                      Hero Subtitle
                    </label>
                    <textarea
                      rows={3}
                      value={draft.hero?.subtitle || ''}
                      onChange={(e) =>
                        updateNested('hero', 'subtitle', e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <ImagePickerField
                    label="Hero Showcase Image (Optional - leaves interactive card if empty)"
                    value={draft.hero?.heroImage || ''}
                    onChange={(url) => updateNested('hero', 'heroImage', url)}
                  />
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-[#050914]">
                    Introduction, About Us &amp; CTA
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-600">
                      Home Introduction Title
                    </label>
                    <input
                      type="text"
                      value={draft.companyIntro?.title || ''}
                      onChange={(e) =>
                        updateNested('companyIntro', 'title', e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-600">
                      Home Introduction Description
                    </label>
                    <textarea
                      rows={2}
                      value={draft.companyIntro?.description || ''}
                      onChange={(e) =>
                        updateNested(
                          'companyIntro',
                          'description',
                          e.target.value
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-600">
                      About Page Headline
                    </label>
                    <input
                      type="text"
                      value={draft.about?.headline || ''}
                      onChange={(e) =>
                        updateNested('about', 'headline', e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-600">
                      About Page Story
                    </label>
                    <textarea
                      rows={3}
                      value={draft.about?.story || ''}
                      onChange={(e) =>
                        updateNested('about', 'story', e.target.value)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Mission Statement
                      </label>
                      <textarea
                        rows={2}
                        value={draft.about?.mission || ''}
                        onChange={(e) =>
                          updateNested('about', 'mission', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Vision Statement
                      </label>
                      <textarea
                        rows={2}
                        value={draft.about?.vision || ''}
                        onChange={(e) =>
                          updateNested('about', 'vision', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        CTA Banner Headline
                      </label>
                      <input
                        type="text"
                        value={draft.ctaSection?.title || ''}
                        onChange={(e) =>
                          updateNested('ctaSection', 'title', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        CTA Button Text
                      </label>
                      <input
                        type="text"
                        value={draft.ctaSection?.buttonText || ''}
                        onChange={(e) =>
                          updateNested(
                            'ctaSection',
                            'buttonText',
                            e.target.value
                          )
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-[#050914]">
                    Contact Details
                  </h2>
                  {[
                    { key: 'email', label: 'Business Email' },
                    { key: 'phone', label: 'Phone Number' },
                    { key: 'whatsapp', label: 'WhatsApp Number' },
                    { key: 'address', label: 'Office Address' },
                    { key: 'businessHours', label: 'Business Hours' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={draft.contact?.[field.key] || ''}
                        onChange={(e) =>
                          updateNested('contact', field.key, e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-bold text-[#050914]">
                    Social Media Links
                  </h2>
                  {[
                    { key: 'linkedin', label: 'LinkedIn URL' },
                    { key: 'instagram', label: 'Instagram URL' },
                    { key: 'twitter', label: 'X / Twitter URL' },
                    { key: 'github', label: 'GitHub URL' },
                    { key: 'youtube', label: 'YouTube URL' },
                    { key: 'facebook', label: 'Facebook URL' },
                    { key: 'dribbble', label: 'Dribbble URL' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        {field.label}
                      </label>
                      <input
                        type="url"
                        value={draft.socialLinks?.[field.key] || ''}
                        onChange={(e) =>
                          updateNested('socialLinks', field.key, e.target.value)
                        }
                        placeholder="https://..."
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-[#050914]">
                  Per-Page SEO Titles &amp; Meta Descriptions
                </h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {SEO_PAGE_KEYS.map(({ key, label }) => (
                    <div
                      key={key}
                      className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                    >
                      <h3 className="font-display text-sm font-bold text-[#050914]">
                        {label}
                      </h3>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-slate-500">
                          Meta Title
                        </label>
                        <input
                          type="text"
                          value={draft.seo?.[key]?.title || ''}
                          onChange={(e) =>
                            updateSeoField(key, 'title', e.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-slate-500">
                          Meta Description
                        </label>
                        <textarea
                          rows={2}
                          value={draft.seo?.[key]?.description || ''}
                          onChange={(e) =>
                            updateSeoField(key, 'description', e.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-slate-500">
                          Keywords
                        </label>
                        <input
                          type="text"
                          value={draft.seo?.[key]?.keywords || ''}
                          onChange={(e) =>
                            updateSeoField(key, 'keywords', e.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'legal' && (
              <div className="space-y-6">
                {[
                  { key: 'privacyPolicy', label: 'Privacy Policy' },
                  { key: 'termsAndConditions', label: 'Terms and Conditions' },
                  { key: 'copyrightPolicy', label: 'Copyright Policy' },
                ].map(({ key, label }) => (
                  <div
                    key={key}
                    className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <h2 className="font-display text-lg font-bold text-[#050914]">
                      {label}
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-slate-600">
                          Page Title
                        </label>
                        <input
                          type="text"
                          value={draft.legalPages?.[key]?.title || ''}
                          onChange={(e) =>
                            updateLegalField(key, 'title', e.target.value)
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase text-slate-600">
                          Last Updated Date
                        </label>
                        <input
                          type="text"
                          value={draft.legalPages?.[key]?.lastUpdated || ''}
                          onChange={(e) =>
                            updateLegalField(key, 'lastUpdated', e.target.value)
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Legal Review Disclaimer
                      </label>
                      <textarea
                        rows={2}
                        value={draft.legalPages?.[key]?.disclaimer || ''}
                        onChange={(e) =>
                          updateLegalField(key, 'disclaimer', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-slate-600">
                        Policy Content (Markdown)
                      </label>
                      <textarea
                        rows={8}
                        value={draft.legalPages?.[key]?.content || ''}
                        onChange={(e) =>
                          updateLegalField(key, 'content', e.target.value)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 font-mono text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {saving ? 'Saving Settings...' : 'Save All Changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

