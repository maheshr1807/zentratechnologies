import { ExternalLink, Github, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { resolveAssetUrl } from '../../services/api';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050914]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0052FF]">
              {project.category}
            </span>
            <h3 className="font-display text-xl font-bold text-[#050914]">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-[#050914]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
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
              className="max-h-96 w-full rounded-xl bg-[#050914] object-contain"
            />
          ) : (
            project.coverImage && (
              <img
                src={resolveAssetUrl(project.coverImage)}
                alt={project.title}
                className="h-64 w-full rounded-xl object-cover"
              />
            )
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] p-4">
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">
                Client
              </p>
              <p className="text-sm font-semibold text-[#050914]">
                {project.clientName || 'Confidential Client'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0052FF] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  Live Preview
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  Source
                  <Github className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-[#050914]">
              Overview
            </h4>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {project.summary || project.description}
            </p>
          </div>

          {project.techStack?.length > 0 && (
            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                Technologies &amp; Capabilities
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg bg-[#050914]/5 px-3 py-1 text-xs font-semibold text-[#050914]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-slate-200 pt-4">
            <Link
              to={`/contact?service=${encodeURIComponent(project.category)}`}
              onClick={onClose}
              className="rounded-xl bg-zentra-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Build Something Similar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

