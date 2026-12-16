import { ArrowRight, CheckCircle2, Target, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../../components/common/SeoHead';
import ServiceIcon from '../../components/common/ServiceIcon';
import SectionHeading from '../../components/ui/SectionHeading';
import { useSettings } from '../../context/SettingsContext';

export default function AboutPage() {
  const { settings } = useSettings();
  const about = settings?.about || {};

  return (
    <>
      <SeoHead pageKey="about" />

      <section className="bg-[#050914] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00B8FF]">
              About Zentra Technologies
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {about.headline || 'About Zentra Technologies'}
            </h1>
            <p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-slate-300">
              {about.story ||
                'Zentra Technologies is a digital solutions agency dedicated to helping businesses build, strengthen and grow their online presence.\n\nWe combine technology, creativity and marketing strategies to deliver affordable and effective digital solutions.'}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0052FF]/10 text-[#0052FF]">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#050914]">
              Our Mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {about.mission ||
                'Empower businesses with innovative digital solutions.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00B8FF]/10 text-[#00B8FF]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#050914]">
              Our Vision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {about.vision ||
                'Become a trusted technology partner for businesses worldwide.'}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Operate"
            title="Core Principles Behind Every Engagement"
            subtitle="We combine disciplined software engineering with creative marketing accountability."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {(about.values || []).map((val, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zentra-gradient text-white">
                  <ServiceIcon name={val.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#050914]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-slate-200 bg-[#050914] p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-bold">
                Built for Indian &amp; International Teams
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Whether you are an early-stage founder in Bengaluru, a D2C brand
                in Dubai, or a SaaS company in London, we integrate cleanly into
                your workflow.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0052FF]" />
                  Weekly Sprint Demos
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00B8FF]" />
                  Full Source Code Ownership
                </span>
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-zentra-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow sm:mt-0"
            >
              Work With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

