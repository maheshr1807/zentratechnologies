import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import SectionHeading from '../../components/ui/SectionHeading';
import { useSettings } from '../../context/SettingsContext';
import { api } from '../../services/api';

const DEFAULT_SERVICES = [
  'Website Development',
  'Meta Ads Management',
  'AI Video Editing & Brand Promotion',
];

export default function ContactPage() {
  const { settings } = useSettings();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [serviceOptions, setServiceOptions] = useState(DEFAULT_SERVICES);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialService || DEFAULT_SERVICES[0],
    budget: '',
    message: '',
    website: '', // hidden anti-spam honeypot
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    api
      .getServices()
      .then((res) => {
        if (res.data?.length > 0) {
          const titles = res.data.map((s) => s.title);
          if (initialService && !titles.includes(initialService)) {
            titles.unshift(initialService);
          }
          setServiceOptions(titles);
          setForm((prev) => ({
            ...prev,
            service: initialService || titles[0],
          }));
        }
      })
      .catch(() => {});
  }, [initialService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const res = await api.submitEnquiry(form);
      setSuccessMessage(
        res.message ||
          'Thank you! Your enquiry has been submitted successfully.'
      );
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: serviceOptions[0] || DEFAULT_SERVICES[0],
        budget: '',
        message: '',
        website: '',
      });
    } catch (err) {
      setErrorMessage(
        err.message || 'Unable to submit enquiry. Please verify your inputs.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const contact = settings?.contact || {};
  const whatsappDigits = String(contact.whatsapp || '').replace(/\D/g, '');

  return (
    <>
      <SeoHead pageKey="contact" />

      <section className="bg-[#050914] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact Zentra Technologies"
            title="Let's Discuss Your Next Digital Project"
            subtitle="Share your goals, timeline, and service needs. We reply to every verified enquiry within 24 business hours."
            dark
          />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#050914] p-8 text-white shadow-xl">
              <h2 className="font-display text-2xl font-bold">
                Direct Contact Channels
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Serving founders and enterprise teams across India, UAE, Europe,
                and North America.
              </p>

              <ul className="mt-7 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8FF]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email || 'contact.zentratechnologies@gmail.com'}`}
                      className="font-semibold text-white hover:text-[#0052FF]"
                    >
                      {contact.email || 'contact.zentratechnologies@gmail.com'}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0052FF]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <p className="font-semibold text-white">
                      {contact.phone || '+91 99401 42475'}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#00B8FF]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="font-semibold text-white">
                      {contact.address ||
                        '205/63 Narayana Pillai Street, Peramanur, Salem'}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0052FF]" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Business Hours
                    </p>
                    <p className="font-semibold text-white">
                      {contact.businessHours ||
                        'Mon - Sat: 10:00 AM - 7:30 PM IST'}
                    </p>
                  </div>
                </li>
              </ul>

              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
            >
              <h2 className="font-display text-2xl font-bold text-[#050914]">
                Send a Project Enquiry
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Fields marked with * are required.
              </p>

              {successMessage && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{successMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Anti-spam honeypot field (hidden from genuine users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-[#050914]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#050914]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#050914]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    minLength={6}
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-[#050914]"
                  >
                    Company / Brand (Optional)
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Innovations"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-[#050914]"
                  >
                    Service Needed *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-semibold text-[#050914]"
                  >
                    Estimated Budget (Optional)
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                  >
                    <option value="">Select range</option>
                    <option value="Under ₹30,000 / $400">
                      Under ₹30,000 / $400
                    </option>
                    <option value="₹30,000 - ₹75,000 / $400 - $1,000">
                      ₹30,000 - ₹75,000 / $400 - $1,000
                    </option>
                    <option value="₹75,000 - ₹2,00,000 / $1,000 - $3,000">
                      ₹75,000 - ₹2,00,000 / $1,000 - $3,000
                    </option>
                    <option value="₹2,00,000+ / $3,000+">
                      ₹2,00,000+ / $3,000+
                    </option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#050914]"
                >
                  Project Details &amp; Goals *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your website, software requirements, design goals, or marketing targets..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/15"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zentra-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

