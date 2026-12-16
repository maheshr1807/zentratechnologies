import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import { api } from '../../services/api';

const EMPTY_FORM = {
  name: '',
  subtitle: '',
  priceINR: 24999,
  priceUSD: 399,
  billingCycle: 'one-time',
  badge: '',
  description: '',
  featuresText: '',
  isPopular: false,
  ctaText: 'Get Started',
  order: 0,
  isActive: true,
};

export default function AdminPricingPage() {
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
      const res = await api.getAdminPricing();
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
      name: item.name || '',
      subtitle: item.subtitle || '',
      priceINR: item.priceINR ?? 0,
      priceUSD: item.priceUSD ?? 0,
      billingCycle: item.billingCycle || 'one-time',
      badge: item.badge || '',
      description: item.description || '',
      featuresText: (item.features || []).join('\n'),
      isPopular: Boolean(item.isPopular),
      ctaText: item.ctaText || 'Get Started',
      order: item.order ?? 0,
      isActive: Boolean(item.isActive),
    });
    setFormOpen(true);
    setFeedback('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    const payload = {
      name: form.name,
      subtitle: form.subtitle,
      priceINR: Number(form.priceINR),
      priceUSD: Number(form.priceUSD),
      billingCycle: form.billingCycle,
      badge: form.badge,
      description: form.description,
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      isPopular: form.isPopular,
      ctaText: form.ctaText,
      order: Number(form.order) || 0,
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        await api.updatePricing(editingId, payload);
        setFeedback('Pricing plan updated successfully.');
      } else {
        await api.createPricing(payload);
        setFeedback('Pricing plan created successfully.');
      }
      setFormOpen(false);
      await loadItems();
    } catch (err) {
      setFeedback(err.message || 'Failed to save pricing plan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pricing plan permanently?')) return;
    await api.deletePricing(id);
    await loadItems();
  };

  return (
    <>
      <SeoHead title="Manage Pricing | Zentra Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#050914]">
              Pricing Plans
            </h1>
            <p className="text-sm text-slate-600">
              Manage INR &amp; USD packages displayed on the public Pricing page.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-zentra-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
          >
            <Plus className="h-4 w-4" />
            Add Pricing Plan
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
                {editingId ? 'Edit Pricing Plan' : 'Create Pricing Plan'}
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
                  Plan Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={form.subtitle}
                  onChange={(e) =>
                    setForm({ ...form, subtitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Price INR (₹) *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.priceINR}
                  onChange={(e) =>
                    setForm({ ...form, priceINR: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Price USD ($) *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.priceUSD}
                  onChange={(e) =>
                    setForm({ ...form, priceUSD: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Billing Cycle
                </label>
                <select
                  value={form.billingCycle}
                  onChange={(e) =>
                    setForm({ ...form, billingCycle: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <option value="one-time">One-Time</option>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  Badge (e.g. Most Popular)
                </label>
                <input
                  type="text"
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Description *
              </label>
              <textarea
                rows={2}
                required
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Included Features (one per line)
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

            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600">
                  CTA Button Text
                </label>
                <input
                  type="text"
                  value={form.ctaText}
                  onChange={(e) =>
                    setForm({ ...form, ctaText: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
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
                  checked={form.isPopular}
                  onChange={(e) =>
                    setForm({ ...form, isPopular: e.target.checked })
                  }
                />
                Highlight Popular
              </label>
              <label className="flex items-center gap-2 pt-6 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm({ ...form, isActive: e.target.checked })
                  }
                />
                Active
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
                {saving ? 'Saving...' : editingId ? 'Update Plan' : 'Create Plan'}
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-5 md:grid-cols-3">
          {loading ? (
            <div className="h-44 animate-pulse rounded-2xl bg-white" />
          ) : (
            items.map((plan) => (
              <div
                key={plan._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#050914]">
                      {plan.name}
                    </h3>
                    {plan.isPopular && (
                      <span className="rounded-full bg-[#0052FF]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0052FF]">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#050914]">
                    ₹{Number(plan.priceINR).toLocaleString('en-IN')}{' '}
                    <span className="text-sm font-semibold text-slate-500">
                      / ${Number(plan.priceUSD).toLocaleString('en-US')}
                    </span>
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span
                    className={
                      plan.isActive ? 'text-emerald-700' : 'text-slate-500'
                    }
                  >
                    {plan.isActive ? 'Active' : 'Hidden'} · {plan.billingCycle}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(plan)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(plan._id)}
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

