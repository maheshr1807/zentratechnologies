import { useEffect, useState } from 'react';
import { Check, Copy, Trash2, Upload } from 'lucide-react';
import SeoHead from '../../components/common/SeoHead';
import { api, resolveAssetUrl } from '../../services/api';

export default function AdminMediaPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [altText, setAltText] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [error, setError] = useState('');

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminMedia();
      setMedia(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      await api.uploadMedia(file, altText);
      setAltText('');
      await loadMedia();
    } catch (err) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image from disk and library?')) return;
    await api.deleteMedia(id);
    await loadMedia();
  };

  const copyUrl = (item) => {
    navigator.clipboard?.writeText(item.url);
    setCopiedId(item._id);
    setTimeout(() => setCopiedId(''), 1500);
  };

  return (
    <>
      <SeoHead title="Media Library | Zentra Admin" />
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#050914]">
            Media Library
          </h1>
          <p className="text-sm text-slate-600">
            Upload and manage images (JPEG, PNG, WebP, GIF) used across services,
            projects, blogs, and brand settings.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-end gap-4">
            <div className="min-w-[220px] flex-1">
              <label className="block text-xs font-semibold uppercase text-slate-600">
                Alt Text / Description (Optional)
              </label>
              <input
                type="text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="e.g. FinPulse dashboard screenshot"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-zentra-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-glow">
              <Upload className="h-4 w-4" />
              <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="hidden"
                onChange={handleUpload}
                disabled={uploading}
              />
            </label>
          </div>
          {error && <p className="mt-3 text-xs text-rose-600">{error}</p>}
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        ) : media.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
            No uploaded images yet. Upload your first asset above.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {media.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                {item.mimeType?.startsWith('video/') ? (
                  <video
                    controls
                    preload="metadata"
                    src={resolveAssetUrl(item.url)}
                    className="h-40 w-full bg-[#050914] object-cover"
                  />
                ) : (
                  <img
                    src={resolveAssetUrl(item.url)}
                    alt={item.altText || item.originalName}
                    className="h-40 w-full bg-slate-100 object-cover"
                  />
                )}
                <div className="space-y-2 p-4">
                  <p className="truncate text-xs font-bold text-[#050914]">
                    {item.originalName}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {(item.size / 1024).toFixed(1)} KB
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => copyUrl(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copiedId === item._id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy URL
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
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

