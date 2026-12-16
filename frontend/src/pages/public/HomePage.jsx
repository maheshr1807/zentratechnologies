import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Film,
  Globe,
  Megaphone,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import ProjectModal from '../../components/common/ProjectModal';
import SeoHead from '../../components/common/SeoHead';
import ServiceIcon from '../../components/common/ServiceIcon';
import SectionHeading from '../../components/ui/SectionHeading';
import { useSettings } from '../../context/SettingsContext';
import { api, resolveAssetUrl } from '../../services/api';

export default function HomePage() {
  const { settings, currency } = useSettings();
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadHomeData = async () => {
      try {
        const [srvRes, projRes, testRes] = await Promise.all([
          api.getServices(true),
          api.getProjects({ featured: 'true' }),
          api.getTestimonials(true),
        ]);
        if (!active) return;
        setServices(srvRes.data.slice(0, 6));
        setProjects(projRes.data.slice(0, 3));
        setTestimonials(testRes.data.slice(0, 3));
      } catch {
        // Keep clean UI state if empty or offline
      } finally {
        if (active) setLoading(false);
      }
    };
    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  const hero = settings?.hero || {};
  const intro = settings?.companyIntro || {};
  const whyChooseUs = settings?.whyChooseUs || {};
  const cta = settings?.ctaSection || {};

  return (
    <>
      <SeoHead pageKey="home" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#050914] text-white">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#0052FF]/25 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-1/6 h-80 w-80 rounded-full bg-[#00B8FF]/25 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-[#00B8FF]" />
              <span>
                {hero.badge || 'Your Digital Growth Partner'}
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {hero.title ||
                'Welcome to Zentra Technologies – Your Digital Growth Partner.'}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subtitle ||
                'We transform ideas into powerful digital experiences through innovative website development, strategic digital marketing and creative AI-powered video solutions.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to={hero.primaryCtaLink || '/contact'}
                className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01] hover:opacity-95"
              >
                {hero.primaryCtaText || 'Get Started'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={hero.secondaryCtaLink || '/services'}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {hero.secondaryCtaText || 'Explore Our Services'}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0052FF]" />
                Custom &amp; Business Websites
              </span>
              <span className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#00B8FF]" />
                Lead-Focused Meta Ads
              </span>
              <span className="flex items-center gap-2">
                <Film className="h-4 w-4 text-[#0052FF]" />
                AI Reels &amp; Promo Videos
              </span>
            </div>
          </div>

          {/* Interactive Agency Solutions Showcase */}
          <div className="lg:col-span-5">
            {hero.heroImage ? (
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0B1328] p-2 shadow-2xl">
                <img
                  src={resolveAssetUrl(hero.heroImage)}
                  alt="Zentra Technologies showcase"
                  className="h-80 w-full rounded-xl object-cover"
                />
              </div>
            ) : (
              <div className="glass-dark animate-float-slow rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-md bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    Zentra Digital Solutions
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-white/10 bg-[#050914]/70 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0052FF]/20 text-[#0052FF]">
                          <Globe className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Website Development
                          </p>
                          <p className="text-xs text-slate-400">
                            Business, E-commerce &amp; Web Apps
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                        Responsive
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#050914]/70 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00B8FF]/20 text-[#00B8FF]">
                          <Megaphone className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Meta Ads Management
                          </p>
                          <p className="text-xs text-slate-400">
                            Facebook &amp; Instagram Lead Funnels
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#0052FF]/20 px-2.5 py-1 text-[11px] font-semibold text-blue-300">
                        Targeted
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-gradient-to-r from-[#0052FF]/20 to-[#00B8FF]/20 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                          AI Video Editing &amp; Brand Promotion
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-white">
                          Reels, Shorts &amp; Business Ads
                        </p>
                      </div>
                      <Film className="h-7 w-7 text-[#00B8FF]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0052FF]">
            {intro.eyebrow || 'Who We Are'}
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#050914] sm:text-4xl">
            {intro.title ||
              'Building, Strengthening & Growing Your Online Presence'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {intro.description ||
              'Zentra Technologies is a digital solutions agency dedicated to helping businesses build, strengthen and grow their online presence. We combine technology, creativity and marketing strategies to deliver affordable and effective digital solutions.'}
          </p>
          <div className="mt-6">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052FF] transition hover:text-[#00B8FF]"
            >
              Discover our story and engineering values
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Capabilities"
            title="Full-Spectrum Software & Digital Growth Services"
            subtitle="Everything modern businesses need to launch faster, scale securely, and acquire customers profitably."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {loading && services.length === 0
              ? Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
                  />
                ))
              : services.map((service) => (
                  <div
                    key={service._id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0052FF]/40 hover:shadow-card"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0052FF]/10 text-[#0052FF] transition group-hover:bg-zentra-gradient group-hover:text-white">
                          <ServiceIcon name={service.icon} className="h-6 w-6" />
                        </div>
                        {(currency === 'INR'
                          ? service.startingPriceINR
                          : service.startingPriceUSD) && (
                          <span className="rounded-full bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-slate-600">
                            From{' '}
                            {currency === 'INR'
                              ? service.startingPriceINR
                              : service.startingPriceUSD}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#050914]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {service.shortDescription}
                      </p>
                      {service.features?.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                          {service.features.map((feat, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0052FF]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052FF] transition group-hover:text-[#00B8FF]"
                      >
                        Request Proposal
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#050914] transition hover:border-[#0052FF] hover:text-[#0052FF]"
            >
              View All Services &amp; Deliverables
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#050914] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Zentra Technologies"
            title={
              whyChooseUs.title ||
              'Why Ambitious Teams Choose Zentra Technologies'
            }
            subtitle={
              whyChooseUs.subtitle ||
              'Senior-led execution, clean codebases, and full-funnel growth expertise without agency bloat.'
            }
            dark
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(whyChooseUs.items || []).map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#0B1328]/80 p-6 transition hover:border-[#00B8FF]/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zentra-gradient text-white">
                  <ServiceIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Projects & Case Studies"
              subtitle="Real software products and growth engines engineered for measurable commercial impact."
              align="left"
            />
            <Link
              to="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#050914] transition hover:border-[#0052FF] hover:text-[#0052FF]"
            >
              All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition hover:-translate-y-1 hover:shadow-card"
              >
                {project.videoUrl ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={
                      project.coverImage
                        ? resolveAssetUrl(project.coverImage)
                        : undefined
                    }
                    src={resolveAssetUrl(project.videoUrl)}
                    className="h-52 w-full bg-[#050914] object-cover"
                  />
                ) : project.coverImage ? (
                  <img
                    src={resolveAssetUrl(project.coverImage)}
                    alt={project.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-52 flex-col justify-between bg-gradient-to-br from-[#050914] via-[#0B1328] to-[#0052FF]/80 p-6 text-white">
                    <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                      {project.category}
                    </span>
                    <p className="font-display text-xl font-bold">
                      {project.title}
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0052FF]">
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#050914]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(project.techStack || []).slice(0, 4).map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#050914] transition hover:text-[#0052FF]"
                      >
                        View Project
                        <ArrowRight className="h-4 w-4" />
                      </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Trust"
            title="What Founders & Growth Leaders Say"
            subtitle="Trusted by fast-moving startups and established teams across India, UAE, UK, and beyond."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  {item.avatar ? (
                    <img
                      src={resolveAssetUrl(item.avatar)}
                      alt={item.clientName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zentra-gradient font-display text-sm font-bold text-white">
                      {item.clientName?.charAt(0) || 'Z'}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold text-[#050914]">
                      {item.clientName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.role}
                      {item.company ? `, ${item.company}` : ''}
                      {item.country ? ` · ${item.country}` : ''}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052FF] hover:text-[#00B8FF]"
            >
              Read all client stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#050914] px-8 py-14 text-center text-white shadow-2xl sm:px-14">
            <div
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#0052FF]/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#00B8FF]/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                {cta.title || 'Ready to Build Something Extraordinary?'}
              </h2>
              <p className="mt-4 text-base text-slate-300">
                {cta.subtitle ||
                  'Tell us about your product roadmap, redesign, or growth campaign. We respond within 24 business hours.'}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to={cta.buttonLink || '/contact'}
                  className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
                >
                  {cta.buttonText || 'Book a Free Discovery Call'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Pricing Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

