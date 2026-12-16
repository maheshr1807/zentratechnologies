import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import SectionHeading from '../../components/ui/SectionHeading';
import { useSettings } from '../../context/SettingsContext';
import { api } from '../../services/api';

const formatPrice = (plan, currency) => {
  if (currency === 'USD') {
    return `$${Number(plan.priceUSD || 0).toLocaleString('en-US')}`;
  }
  return `₹${Number(plan.priceINR || 0).toLocaleString('en-IN')}`;
};

const cycleLabel = (cycle) => {
  if (cycle === 'monthly') return '/ month';
  if (cycle === 'quarterly') return '/ quarter';
  if (cycle === 'custom') return 'custom';
  return 'one-time';
};

export default function PricingPage() {
  const { currency, setCurrency } = useSettings();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getPricing()
      .then((res) => setPlans(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead pageKey="pricing" />

      <section className="bg-[#050914] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Recommended Business Packages"
            title="Packages Built to Launch & Scale Your Brand"
            subtitle="Combine website development, Meta Ads, and AI promotional videos into transparent packages in INR and USD."
            dark
          />

          <div className="mt-8 inline-flex items-center rounded-xl border border-white/15 bg-white/10 p-1">
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                currency === 'INR'
                  ? 'bg-zentra-gradient text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              India (INR ₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                currency === 'USD'
                  ? 'bg-zentra-gradient text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              International (USD $)
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-8 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-96 animate-pulse rounded-2xl bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan._id}
                  className={`relative flex flex-col justify-between rounded-2xl p-8 transition ${
                    plan.isPopular
                      ? 'border-2 border-[#0052FF] bg-[#050914] text-white shadow-2xl'
                      : 'border border-slate-200 bg-white text-[#111827] shadow-sm hover:shadow-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-xl font-bold">
                        {plan.name}
                      </h2>
                      {(plan.badge || plan.isPopular) && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            plan.isPopular
                              ? 'bg-zentra-gradient text-white'
                              : 'bg-[#0052FF]/10 text-[#0052FF]'
                          }`}
                        >
                          {plan.badge || 'Popular'}
                        </span>
                      )}
                    </div>
                    {plan.subtitle && (
                      <p
                        className={`mt-2 text-sm ${
                          plan.isPopular ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    )}

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold">
                        {formatPrice(plan, currency)}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          plan.isPopular ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {cycleLabel(plan.billingCycle)}
                      </span>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        plan.isPopular ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-slate-200/20 pt-6">
                      {(plan.features || []).map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              plan.isPopular
                                ? 'text-[#00B8FF]'
                                : 'text-[#0052FF]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(plan.name)}`}
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                      plan.isPopular
                        ? 'bg-zentra-gradient text-white shadow-glow hover:opacity-95'
                        : 'bg-[#050914] text-white hover:bg-[#0052FF]'
                    }`}
                  >
                    {plan.ctaText || 'Get Started'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <h3 className="font-display text-xl font-bold text-[#050914]">
              Need a Custom Enterprise Architecture or Dedicated Pod?
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              We prepare tailored milestone proposals with fixed scopes or
              monthly retainers based on your engineering and marketing targets.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow"
            >
              Request Custom Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

