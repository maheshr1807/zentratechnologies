import { useEffect, useState } from 'react';
import { ExternalLink, Globe, Pencil, Plus, Save, Trash2, Upload, X } from 'lucide-react';
import ImagePickerField from '../../components/admin/ImagePickerField';
import SeoHead from '../../components/common/SeoHead';
import { useSettings } from '../../context/SettingsContext';
import { api, resolveAssetUrl } from '../../services/api';

const EMPTY_FORM = {
  title: '',
  category: 'Website Development',
  clientName: '',
  summary: '',
  techStackText: '',
  coverImage: '',
  videoUrl: '',
  liveUrl: '',
  repoUrl: '',
  isFeatured: true,
  isPublished: true,
  order: 0,
};

export default function AdminProjectsPage() {
  const { settings, refreshSettings } = useSettings();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [personalForm, setPersonalForm] = useState({
    enabled: true,
    badge: 'Founder & Lead Engineer',
    title: 'Explore My Personal Portfolio',
    description:
      'Discover my individual full-stack builds, UI experiments, and technical background on my personal portfolio website.',
    buttonText: 'Visit Personal Portfolio',
    url: '',
  });
  const [savingPersonal, setSavingPersonal] = useState(false);

  useEffect(() => {
    if (settings?.personalPortfolio) {
      setPersonalForm({
        enabled: settings.personalPortfolio.enabled ?? true,
        badge: settings.personalPortfolio.badge || 'Founder & Lead Engineer',
        title:
          settings.personalPortfolio.title || 'Explore My Personal Portfolio',
        description:
          settings.personalPortfolio.description ||
          'Discover my individual full-stack builds, UI experiments, and technical background on my personal portfolio website.',
        buttonText:
          settings.personalPortfolio.buttonText || 'Visit Personal Portfolio',
        url: settings.personalPortfolio.url || '',
      });
    }
  }, [settings]);

  const handleSavePersonal = async (e) => {
    e.preventDefault();
    setSavingPersonal(true);
    setFeedback('');
    try {
      await api.updateSettings({ personalPortfolio: personalForm });
      await refreshSettings();
      setFeedback('Personal Portfolio URL section updated.');
    } catch (err) {
      setFeedback(err.message || 'Failed to save Personal Portfolio section.');
    } finally {
      setSavingPersonal(false);
    }
  };

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminProjects();
      setItems(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
    setFeedback('');
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      category: item.category || 'Website Development',
      clientName: item.clientName || '',
      summary: item.summary || '',
      techStackText: (item.techStack || []).join(', '),
      coverImage: item.coverImage || '',
      videoUrl: item.videoUrl || '',
      liveUrl: item.liveUrl || '',
      repoUrl: item.repoUrl || '',
      isFeatured: Boolean(item.isFeatured),
      isPublished: Boolean(item.isPublished),
      order: item.order ?? 0,
    });
    setFormOpen(true);
    setFeedback('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    const payload = {
      title: form.title,
      category: form.category,
      clientName: form.clientName,
      summary: form.summary,
      description: form.summary,
      techStack: form.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      coverImage: form.coverImage,
      videoUrl: form.videoUrl,
      liveUrl: form.liveUrl,
      repoUrl: form.repoUrl,
      isFeatured: form.isFeatured,
      isPublished: form.isPublished,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await api.updateProject(editingId, payload);
        setFeedback('Project updated successfully.');
      } else {
        await api.createProject(payload);
        setFeedback('Project created and published to portfolio.');
      }
      setFormOpen(false);
      await loadItems();
    } catch (err) {
      setFeedback(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return;
    await api.deleteProject(id);
    await loadItems();
  };

  return (
    <>
      <SeoHead title="Manage Portfolio | Zentra Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#050914]">
              Portfolio &amp; Projects
            </h1>
            <p className="text-sm text-slate-600">
              New published projects automatically appear on the public Portfolio
              page.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </div>

        {feedback && (
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            {feedback}
          </div>
        )}

        <form
          onSubmit={handleSavePersonal}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0052FF]/10 text-[#0052FF]">
                <Globe className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[#050914]">
                  Personal Portfolio Link Section
                </h2>
                <p className="text-xs text-slate-500">
                  Add your personal portfolio website URL to showcase it on the
                  public Portfolio / Projects page.
                </p>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={personalForm.enabled}
                onChange={(e) =>
                  setPersonalForm({
                    ...personalForm,
                    enabled: e.target.checked,
                  })
                }
              />
              Show on Portfolio Page
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Personal Portfolio URL *
              </label>
              <input
                type="url"
                value={personalForm.url}
                onChange={(e) =>
                  setPersonalForm({ ...personalForm, url: e.target.value })
                }
                placeholder="https://your-portfolio-link.com"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Section Heading
              </label>
              <input
                type="text"
                value={personalForm.title}
                onChange={(e) =>
                  setPersonalForm({ ...personalForm, title: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Badge Label
              </label>
              <input
                type="text"
                value={personalForm.badge}
                onChange={(e) =>
                  setPersonalForm({ ...personalForm, badge: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Button Label
              </label>
              <input
                type="text"
                value={personalForm.buttonText}
                onChange={(e) =>
                  setPersonalForm({
                    ...personalForm,
                    buttonText: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600">
              Short Description
            </label>
            <input
              type="text"
              value={personalForm.description}
              onChange={(e) =>
                setPersonalForm({
                  ...personalForm,
                  description: e.target.value,
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {personalForm.url ? (
              <a
                href={personalForm.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052FF] hover:underline"
              >
                Preview link
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="text-xs text-slate-400">
                Enter a valid https:// URL to display this section publicly.
              </span>
            )}

            <button
              type="submit"
              disabled={savingPersonal}
              className="inline-flex items-center gap-2 rounded-xl bg-[#050914] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0052FF] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {savingPersonal ? 'Saving...' : 'Save Personal Portfolio'}
            </button>
          </div>
        </form>

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-lg font-bold text-[#050914]">
                {editingId ? 'Edit Project' : 'Add Portfolio Project'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Category *
                </label>
                <input
                  type="text"
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="Full Stack Development"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Client Name
                </label>
                <input
                  type="text"
                  value={form.clientName}
                  onChange={(e) =>
                    setForm({ ...form, clientName: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Summary *
              </label>
              <textarea
                rows={3}
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Tech Stack (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.techStackText}
                  onChange={(e) =>
                    setForm({ ...form, techStackText: e.target.value })
                  }
                  placeholder="React, Node.js, MongoDB, Tailwind CSS"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Live URL (optional)
                </label>
                <input
                  type="url"
                  value={form.liveUrl}
                  onChange={(e) =>
                    setForm({ ...form, liveUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Repo URL (optional)
                </label>
                <input
                  type="url"
                  value={form.repoUrl}
                  onChange={(e) =>
                    setForm({ ...form, repoUrl: e.target.value })
                  }
                  placeholder="https://github.com/..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <ImagePickerField
              label="Cover Image"
              value={form.coverImage}
              onChange={(url) => setForm({ ...form, coverImage: url })}
            />

            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                Project Video (Optional - MP4 / WebM)
              </label>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={form.videoUrl || ''}
                  onChange={(e) =>
                    setForm({ ...form, videoUrl: e.target.value })
                  }
                  placeholder="/uploads/video.mp4 or https://..."
                  className="min-w-[200px] flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#0052FF]"
                />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#050914] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0052FF]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingVideo ? 'Uploading...' : 'Upload Video'}</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    className="hidden"
                    disabled={uploadingVideo}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setUploadingVideo(true);
                      setFeedback('');
                      try {
                        const res = await api.uploadVideo(file);
                        setForm((prev) => ({
                          ...prev,
                          videoUrl: res.data.url,
                        }));
                      } catch (err) {
                        setFeedback(err.message || 'Video upload failed.');
                      } finally {
                        setUploadingVideo(false);
                        e.target.value = '';
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Order
                </label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 pt-6 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                />
                Featured on Home
              </label>

              <label className="flex items-center gap-2 pt-6 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) =>
                    setForm({ ...form, isPublished: e.target.checked })
                  }
                />
                Published
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#050914] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0052FF] disabled:opacity-60"
              >
                {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="h-48 animate-pulse rounded-2xl bg-white" />
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                {item.videoUrl ? (
                  <video
                    controls
                    preload="metadata"
                    poster={
                      item.coverImage
                        ? resolveAssetUrl(item.coverImage)
                        : undefined
                    }
                    src={resolveAssetUrl(item.videoUrl)}
                    className="h-40 w-full bg-[#050914] object-cover"
                  />
                ) : item.coverImage ? (
                  <img
                    src={resolveAssetUrl(item.coverImage)}
                    alt={item.title}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-32 items-end bg-[#050914] p-4 text-white">
                    <span className="text-xs font-semibold text-[#00B8FF]">
                      {item.category}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0052FF]">
                        {item.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          item.isPublished
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {item.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[#050914]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3 text-xs">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

