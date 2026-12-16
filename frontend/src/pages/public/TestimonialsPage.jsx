import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Star } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import SectionHeading from '../../components/ui/SectionHeading';
import { api, resolveAssetUrl } from '../../services/api';

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getTestimonials()
      .then((res) => setTestimonials(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead pageKey="testimonials" />

      <section className="bg-[#050914] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by Founders & Teams Worldwide"
            subtitle="Verified client experiences from software builds, UI/UX sprints, and performance marketing retainers."
            dark
          />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-2xl bg-white"
                />
              ))}
            </div>
          ) : testimonials.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-600">
              No testimonials published yet.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item) => (
                <article
                  key={item._id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: item.rating || 5 }).map(
                          (_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-current" />
                          )
                        )}
                      </div>
                      <Quote className="h-6 w-6 text-[#0052FF]/25" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    {item.projectTitle && (
                      <p className="mt-4 inline-block rounded-md bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#0052FF]">
                        Project: {item.projectTitle}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    {item.avatar ? (
                      <img
                        src={resolveAssetUrl(item.avatar)}
                        alt={item.clientName}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zentra-gradient font-display text-sm font-bold text-white">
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
                </article>
              ))}
            </div>
          )}

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow"
            >
              Become Our Next Success Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

