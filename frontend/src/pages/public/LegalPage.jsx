import { AlertTriangle, FileText } from 'lucide-react';
import MarkdownRenderer from '../../components/common/MarkdownRenderer';
import SeoHead from '../../components/common/SeoHead';
import { useSettings } from '../../context/SettingsContext';

export default function LegalPage({ type }) {
  const { settings, loading } = useSettings();
  const pageData = settings?.legalPages?.[type] || {};

  const fallbackTitles = {
    privacyPolicy: 'Privacy Policy',
    termsAndConditions: 'Terms and Conditions',
    copyrightPolicy: 'Copyright Policy',
  };

  const title = pageData.title || fallbackTitles[type] || 'Legal Policy';

  return (
    <>
      <SeoHead pageKey={type} />

      <section className="bg-[#050914] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-[#00B8FF]">
            <FileText className="h-3.5 w-3.5" />
            <span>Legal &amp; Governance</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            {title}
          </h1>
          {pageData.lastUpdated && (
            <p className="mt-2 text-sm text-slate-400">
              Last Updated: {pageData.lastUpdated}
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {loading ? (
            <div className="h-96 animate-pulse rounded-2xl bg-white p-8" />
          ) : (
            <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
              {pageData.disclaimer && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <p>{pageData.disclaimer}</p>
                </div>
              )}

              <MarkdownRenderer
                content={
                  pageData.content ||
                  'Policy content can be edited from the Zentra Technologies Admin Panel.'
                }
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}

