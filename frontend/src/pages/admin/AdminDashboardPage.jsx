import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Briefcase,
  CreditCard,
  FolderKanban,
  Image,
  Mail,
  MessageSquareQuote,
} from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import { api } from '../../services/api';

const STATUS_BADGE = {
  new: 'bg-blue-100 text-blue-800',
  'in-review': 'bg-amber-100 text-amber-800',
  replied: 'bg-emerald-100 text-emerald-800',
  archived: 'bg-slate-200 text-slate-700',
};

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getDashboardAnalytics()
      .then((res) => setAnalytics(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const counts = analytics?.counts || {};
  const cards = [
    {
      label: 'Total Enquiries',
      value: counts.totalEnquiries ?? 0,
      sub: `${counts.newEnquiries ?? 0} new awaiting review`,
      icon: Mail,
      to: '/admin/enquiries',
      accent: 'text-[#0052FF] bg-[#0052FF]/10',
    },
    {
      label: 'Services',
      value: counts.services ?? 0,
      sub: `${counts.activeServices ?? 0} active on site`,
      icon: Briefcase,
      to: '/admin/services',
      accent: 'text-[#00B8FF] bg-[#00B8FF]/10',
    },
    {
      label: 'Portfolio Projects',
      value: counts.projects ?? 0,
      sub: `${counts.publishedProjects ?? 0} published`,
      icon: FolderKanban,
      to: '/admin/projects',
      accent: 'text-emerald-600 bg-emerald-500/10',
    },
    {
      label: 'Pricing Plans',
      value: counts.pricing ?? 0,
      sub: 'INR & USD tiers',
      icon: CreditCard,
      to: '/admin/pricing',
      accent: 'text-amber-600 bg-amber-500/10',
    },
    {
      label: 'Testimonials',
      value: counts.testimonials ?? 0,
      sub: 'Client social proof',
      icon: MessageSquareQuote,
      to: '/admin/testimonials',
      accent: 'text-[#0052FF] bg-[#0052FF]/10',
    },
    {
      label: 'Media Assets',
      value: counts.media ?? 0,
      sub: 'Uploaded images',
      icon: Image,
      to: '/admin/media',
      accent: 'text-slate-700 bg-slate-200',
    },
  ];

  const maxEnquiryServiceCount = Math.max(
    1,
    ...(analytics?.enquiriesByService || []).map((i) => i.count)
  );

  return (
    <>
      <SeoHead title="Admin Analytics | Zentra Technologies" />

      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#050914]">
              Dashboard Overview
            </h1>
            <p className="text-sm text-slate-600">
              Live operational metrics across your public website and enquiries.
            </p>
          </div>
          <Link
            to="/admin/settings"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#050914] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0052FF]"
          >
            Edit Site Content &amp; SEO
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0052FF]/40 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-extrabold text-[#050914]">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
                </Link>
              );
            })}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#050914]">
                Recent Contact Enquiries
              </h2>
              <Link
                to="/admin/enquiries"
                className="text-xs font-semibold text-[#0052FF] hover:underline"
              >
                Manage All
              </Link>
            </div>

            {!analytics?.recentEnquiries?.length ? (
              <p className="mt-6 text-sm text-slate-500">
                No contact enquiries received yet.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {analytics.recentEnquiries.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#050914]">
                        {item.name}{' '}
                        <span className="font-normal text-slate-500">
                          ({item.email})
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.service} ·{' '}
                        {new Date(item.createdAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        STATUS_BADGE[item.status] || STATUS_BADGE.new
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-[#050914]">
              Enquiries by Service
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Breakdown of inbound client demand
            </p>

            {!analytics?.enquiriesByService?.length ? (
              <p className="mt-6 text-sm text-slate-500">
                Enquiry distribution will appear once leads arrive.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {analytics.enquiriesByService.map((row) => (
                  <div key={row.service}>
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{row.service}</span>
                      <span>{row.count}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-zentra-gradient"
                        style={{
                          width: `${Math.round(
                            (row.count / maxEnquiryServiceCount) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

