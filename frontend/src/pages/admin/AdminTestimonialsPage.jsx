import { useEffect, useState } from 'react';
import { Pencil, Plus, Star, Trash2, X } from 'lucide-react';
import ImagePickerField from '../../components/admin/ImagePickerField';
import SeoHead from '../../components/common/SeoHead';
import { api } from '../../services/api';

const EMPTY_FORM = {
  clientName: '',
  role: '',
  company: '',
  country: 'India',
  avatar: '',
  quote: '',
  rating: 5,
  projectTitle: '',
  isFeatured: true,
  isPublished: true,
  order: 0,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminTestimonials();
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
      clientName: item.clientName || '',
      role: item.role || '',
      company: item.company || '',
      country: item.country || 'India',
      avatar: item.avatar || '',
      quote: item.quote || '',
      rating: item.rating ?? 5,
      projectTitle: item.projectTitle || '',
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
      ...form,
      rating: Number(form.rating) || 5,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await api.updateTestimonial(editingId, payload);
        setFeedback('Testimonial updated successfully.');
      } else {
        await api.createTestimonial(payload);
        setFeedback('Testimonial created successfully.');
      }
      setFormOpen(false);
      await loadItems();
    } catch (err) {
      setFeedback(err.message || 'Failed to save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial permanently?')) return;
    await api.deleteTestimonial(id);
    await loadItems();
  };

  return (
    <>
      <SeoHead title="Manage Testimonials | Zentra Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#050914]">
              Client Testimonials
            </h1>
            <p className="text-sm text-slate-600">
              Manage client reviews displayed on the Home and Testimonials pages.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
          >
            <Plus className="h-4 w-4" />
            Add Testimonial
          </button>
        </div>

        {feedback && (
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            {feedback}
          </div>
        )}

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-lg font-bold text-[#050914]">
                {editingId ? 'Edit Testimonial' : 'Add Client Testimonial'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.clientName}
                  onChange={(e) =>
                    setForm({ ...form, clientName: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Role / Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Company
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Country
                </label>
                <input
                  type="text"
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Project Reference
                </label>
                <input
                  type="text"
                  value={form.projectTitle}
                  onChange={(e) =>
                    setForm({ ...form, projectTitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Rating (1-5)
                </label>
                <select
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Quote *
              </label>
              <textarea
                rows={3}
                required
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <ImagePickerField
              label="Client Avatar (Optional)"
              value={form.avatar}
              onChange={(url) => setForm({ ...form, avatar: url })}
            />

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
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Testimonial'
                    : 'Create Testimonial'}
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="h-44 animate-pulse rounded-2xl bg-white" />
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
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
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-sm font-bold text-[#050914]">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.role}
                    {item.company ? `, ${item.company}` : ''}
                  </p>
                </div>

                <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3 text-xs">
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
            ))
          )}
        </div>
      </div>
    </>
  );
}

