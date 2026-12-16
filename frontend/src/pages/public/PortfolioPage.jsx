import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import ProjectModal from '../../components/common/ProjectModal';
import SeoHead from '../../components/common/SeoHead';
import SectionHeading from '../../components/ui/SectionHeading';
import { useSettings } from '../../context/SettingsContext';
import { api, resolveAssetUrl } from '../../services/api';

const isSafeHttpUrl = (value) => /^https?:\/\//i.test(String(value || '').trim());

export default function PortfolioPage() {
  const { settings } = useSettings();
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProjects()
      .then((res) => setProjects(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const personal = settings?.personalPortfolio || {};
  const showPersonalSection =
    personal.enabled !== false && isSafeHttpUrl(personal.url);

  return (
    <>
      <SeoHead pageKey="portfolio" />

      <section className="bg-[#050914] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio"
            title="Work Built for Speed, Security & ROI"
            subtitle="Explore production applications, design systems, and acquisition funnels delivered for Indian and international clients."
            dark
          />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-[#050914] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0052FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-2xl bg-white"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-600">
              No projects found in this category.
            </div>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <article
                  key={project._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card"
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
                      className="h-52 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-52 flex-col justify-between bg-gradient-to-br from-[#050914] via-[#0B1328] to-[#00B8FF]/70 p-6 text-white">
                      <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                        {project.category}
                      </span>
                      <h3 className="font-display text-xl font-bold">
                        {project.title}
                      </h3>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#0052FF]">
                          {project.category}
                        </span>
                        {project.isFeatured && (
                          <span className="rounded-full bg-[#00B8FF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#00B8FF]">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#050914]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {(project.techStack || []).map((tech, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#050914] hover:text-[#0052FF]"
                      >
                        View Project
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0052FF]"
                        >
                          Live
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {showPersonalSection && (
            <div className="mt-16 overflow-hidden rounded-3xl border-2 border-[#0095FF]/60 bg-[#050914] p-8 text-white shadow-[0_0_32px_rgba(0,184,255,0.18)] sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#0052FF]/15 px-3.5 py-1 text-xs font-semibold text-[#00D4FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {personal.badge || 'Founder & Lead Engineer'}
                  </span>
                  <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                    {personal.title || 'Explore My Personal Portfolio'}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    {personal.description ||
                      'Discover my individual full-stack builds, UI experiments, and technical background on my personal portfolio website.'}
                  </p>
                </div>

                <a
                  href={personal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#0052FF] to-[#00B8FF] px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
                >
                  {personal.buttonText || 'Visit Personal Portfolio'}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

