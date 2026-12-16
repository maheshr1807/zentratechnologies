import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import ImagePickerField from '../../components/admin/ImagePickerField';
import SeoHead from '../../components/common/SeoHead';
import ServiceIcon from '../../components/common/ServiceIcon';
import { api } from '../../services/api';

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  description: '',
  icon: 'Code2',
  image: '',
  featuresText: '',
  deliverablesText: '',
  startingPriceINR: '',
  startingPriceUSD: '',
  isFeatured: true,
  isActive: true,
  order: 0,
  seoTitle: '',
  seoDescription: '',
};

const ICON_OPTIONS = [
  'Globe',
  'Code2',
  'Palette',
  'Megaphone',
  'Film',
  'TrendingUp',
  'Layers',
  'ShieldCheck',
  'Rocket',
  'Cpu',
];

export default function AdminServicesPage() {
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
      const res = await api.getAdminServices();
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
      shortDescription: item.shortDescription || '',
      description: item.description || '',
      icon: item.icon || 'Code2',
      image: item.image || '',
      featuresText: (item.features || []).join('\n'),
      deliverablesText: (item.deliverables || []).join('\n'),
      startingPriceINR: item.startingPriceINR || '',
      startingPriceUSD: item.startingPriceUSD || '',
      isFeatured: Boolean(item.isFeatured),
      isActive: Boolean(item.isActive),
      order: item.order ?? 0,
      seoTitle: item.seoTitle || '',
      seoDescription: item.seoDescription || '',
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
      shortDescription: form.shortDescription,
      description: form.description,
      icon: form.icon,
      image: form.image,
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: form.deliverablesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      startingPriceINR: form.startingPriceINR,
      startingPriceUSD: form.startingPriceUSD,
      isFeatured: form.isFeatured,
      isActive: form.isActive,
      order: Number(form.order) || 0,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
    };

    try {
      if (editingId) {
        await api.updateService(editingId, payload);
        setFeedback('Service updated successfully.');
      } else {
        await api.createService(payload);
        setFeedback('Service created successfully.');
      }
      setFormOpen(false);
      await loadItems();
    } catch (err) {
      setFeedback(err.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service permanently?')) return;
    await api.deleteService(id);
    await loadItems();
  };

  return (
    <>
      <SeoHead title="Manage Services | Zentra Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#050914]">
              Services Management
            </h1>
            <p className="text-sm text-slate-600">
              Create, update, and organize service offerings shown publicly.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
          >
            <Plus className="h-4 w-4" />
            Add Service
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
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-lg font-bold text-[#050914]">
                {editingId ? 'Edit Service' : 'Create New Service'}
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
                  Service Title *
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
                  Icon
                </label>
                <select
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Starting Price (INR)
                </label>
                <input
                  type="text"
                  value={form.startingPriceINR}
                  onChange={(e) =>
                    setForm({ ...form, startingPriceINR: e.target.value })
                  }
                  placeholder="₹24,999"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Starting Price (USD)
                </label>
                <input
                  type="text"
                  value={form.startingPriceUSD}
                  onChange={(e) =>
                    setForm({ ...form, startingPriceUSD: e.target.value })
                  }
                  placeholder="$399"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Short Description *
              </label>
              <input
                type="text"
                required
                value={form.shortDescription}
                onChange={(e) =>
                  setForm({ ...form, shortDescription: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Full Description *
              </label>
              <textarea
                rows={4}
                required
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Features (one per line)
                </label>
                <textarea
                  rows={4}
                  value={form.featuresText}
                  onChange={(e) =>
                    setForm({ ...form, featuresText: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Deliverables (one per line)
                </label>
                <textarea
                  rows={4}
                  value={form.deliverablesText}
                  onChange={(e) =>
                    setForm({ ...form, deliverablesText: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <ImagePickerField
              label="Service Cover Image (Optional)"
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Display Order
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
                Featured on Home Page
              </label>

              <label className="flex items-center gap-2 pt-6 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm({ ...form, isActive: e.target.checked })
                  }
                />
                Active (Publicly Visible)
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
                {saving ? 'Saving...' : editingId ? 'Update Service' : 'Create Service'}
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {loading ? (
            <div className="h-36 animate-pulse rounded-2xl bg-white" />
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0052FF]/10 text-[#0052FF]">
                      <ServiceIcon name={item.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#050914]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {item.shortDescription}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.isActive
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {item.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="text-slate-500">
                    Order: {item.order} · {item.isFeatured ? 'Featured' : 'Standard'}
                  </span>
                  <div className="flex items-center gap-2">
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

