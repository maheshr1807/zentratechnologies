import { useCallback, useEffect, useState } from 'react';
import { Mail, Phone, Save, Trash2 } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import { api } from '../../services/api';

const STATUS_OPTIONS = ['new', 'in-review', 'replied', 'archived'];

const STATUS_STYLE = {
  new: 'bg-blue-100 text-blue-800',
  'in-review': 'bg-amber-100 text-amber-800',
  replied: 'bg-emerald-100 text-emerald-800',
  archived: 'bg-slate-200 text-slate-700',
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [notesDraft, setNotesDraft] = useState({});
  const [statusDraft, setStatusDraft] = useState({});
  const [savingId, setSavingId] = useState('');

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAdminEnquiries(filter);
      const list = res.data || [];
      setEnquiries(list);
      const nextNotes = {};
      const nextStatus = {};
      for (const item of list) {
        nextNotes[item._id] = item.adminNotes || '';
        nextStatus[item._id] = item.status || 'new';
      }
      setNotesDraft(nextNotes);
      setStatusDraft(nextStatus);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const handleSave = async (id) => {
    setSavingId(id);
    try {
      await api.updateEnquiry(id, {
        status: statusDraft[id],
        adminNotes: notesDraft[id],
      });
      await loadEnquiries();
    } finally {
      setSavingId('');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    await api.deleteEnquiry(id);
    await loadEnquiries();
  };

  return (
    <>
      <SeoHead title="Contact Enquiries | Zentra Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#050914]">
              Contact Enquiries
            </h1>
            <p className="text-sm text-slate-600">
              Review inbound leads, track follow-up statuses, and store internal
              notes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['all', ...STATUS_OPTIONS].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                  filter === st
                    ? 'bg-[#050914] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0052FF]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="h-44 animate-pulse rounded-2xl bg-white" />
        ) : enquiries.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
            No enquiries found for this filter.
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-lg font-bold text-[#050914]">
                        {item.name}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          STATUS_STYLE[item.status] || STATUS_STYLE.new
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="rounded-md bg-[#0052FF]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0052FF]">
                        {item.service}
                      </span>
                      {item.budget && (
                        <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          Budget: {item.budget}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1 hover:text-[#0052FF]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {item.email}
                      </a>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" />
                        {item.phone}
                      </span>
                      {item.company && <span>Company: {item.company}</span>}
                      <span>
                        Received:{' '}
                        {new Date(item.createdAt).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>

                <div className="mt-4 rounded-xl bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700">
                  {item.message}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold uppercase text-slate-500">
                      Status
                    </label>
                    <select
                      value={statusDraft[item._id] || 'new'}
                      onChange={(e) =>
                        setStatusDraft({
                          ...statusDraft,
                          [item._id]: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold capitalize"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-7">
                    <label className="block text-[11px] font-semibold uppercase text-slate-500">
                      Internal Admin Notes
                    </label>
                    <input
                      type="text"
                      value={notesDraft[item._id] || ''}
                      onChange={(e) =>
                        setNotesDraft({
                          ...notesDraft,
                          [item._id]: e.target.value,
                        })
                      }
                      placeholder="Call notes, proposal link, follow-up date..."
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="flex items-end sm:col-span-2">
                    <button
                      type="button"
                      disabled={savingId === item._id}
                      onClick={() => handleSave(item._id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#050914] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0052FF] disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {savingId === item._id ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

