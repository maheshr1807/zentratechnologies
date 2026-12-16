import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import ServiceIcon from '../../components/common/ServiceIcon';
import { useSettings } from '../../context/SettingsContext';
import { api, resolveAssetUrl } from '../../services/api';

export default function ServicesPage() {
  const { currency } = useSettings();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    api
      .getServices()
      .then((res) => setServices(res.data))
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead pageKey="services" />

      <section className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-[#050914] py-20 text-white sm:py-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#0052FF]/15 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[#00D4FF]/15 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Our <span className="text-[#00B8FF]">Services</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Zentra Technologies delivers focused digital solutions across
              Website Development, Meta Ads Management, and AI Video Editing
              &amp; Brand Promotion.
            </p>
          </div>

          {loading ? (
            <div className="mt-14 grid gap-7 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-[20px] border-2 border-[#0095FF]/30 bg-[#081226]"
                />
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="mt-14 rounded-[20px] border-2 border-[#0095FF]/50 bg-[#081226] p-12 text-center text-slate-300">
              No active services published yet.
            </div>
          ) : (
            <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service._id}
                  className="group flex flex-col items-center justify-between rounded-[20px] border-2 border-[#0095FF]/70 bg-[#081226]/95 px-7 py-10 text-center shadow-[0_0_26px_rgba(0,184,255,0.14)] transition duration-300 hover:-translate-y-1.5 hover:border-[#00D4FF] hover:shadow-[0_0_36px_rgba(0,212,255,0.3)]"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0052FF]/10 text-[#00B8FF] transition duration-300 group-hover:scale-110 group-hover:text-[#00D4FF]">
                      <ServiceIcon name={service.icon} className="h-10 w-10" />
                    </div>

                    <h2 className="mt-6 font-display text-2xl font-extrabold text-white">
                      {service.title}
                    </h2>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00B8FF] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-4px_rgba(0,184,255,0.45)] transition hover:brightness-110"
                    >
                      Read More
                    </button>


                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-16 rounded-2xl border border-[#0095FF]/30 bg-[#081226]/90 px-6 py-8 text-center sm:flex sm:items-center sm:justify-between sm:px-10 sm:text-left">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Ready to launch your website, Meta Ads, or AI video campaign?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Tell us what you need and get a tailored proposal within 24
                business hours.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00B8FF] px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 sm:mt-0"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050914]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[20px] border-2 border-[#0095FF]/70 bg-[#081226] text-white shadow-[0_0_40px_rgba(0,184,255,0.28)]">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#081226]/95 px-6 py-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0052FF]/20 text-[#00B8FF]">
                  <ServiceIcon
                    name={selectedService.icon}
                    className="h-5 w-5"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {selectedService.title}
                  </h3>
                  {(currency === 'INR'
                    ? selectedService.startingPriceINR
                    : selectedService.startingPriceUSD) && (
                      <p className="text-xs font-semibold text-[#00D4FF]">
                        Starting at{' '}
                        {currency === 'INR'
                          ? selectedService.startingPriceINR
                          : selectedService.startingPriceUSD}
                      </p>
                    )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="rounded-lg border border-white/15 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close service details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {selectedService.image && (
                <img
                  src={resolveAssetUrl(selectedService.image)}
                  alt={selectedService.title}
                  className="h-52 w-full rounded-xl object-cover"
                />
              )}

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedService.description}
              </p>

              {selectedService.features?.length > 0 && (
                <div className="rounded-xl border border-white/10 bg-[#050914]/70 p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#00B8FF]">
                    What&apos;s Included
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {selectedService.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedService.deliverables?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Deliverables
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedService.deliverables.map((del, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-[#0095FF]/40 bg-[#0052FF]/10 px-3 py-1.5 text-xs font-semibold text-slate-100"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/10"
                >
                  Close
                </button>
                <Link
                  to={`/contact?service=${encodeURIComponent(selectedService.title)}`}
                  onClick={() => setSelectedService(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066FF] to-[#00B8FF] px-6 py-2.5 text-sm font-semibold text-white shadow-glow hover:brightness-110"
                >
                  Get a Quote for {selectedService.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
