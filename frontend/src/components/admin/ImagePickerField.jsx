import { useState } from 'react';
import { Image as ImageIcon, Upload } from 'lucide-react';
import { api, resolveAssetUrl } from '../../services/api';

export default function ImagePickerField({
  label = 'Image URL',
  value = '',
  onChange,
  helperText = 'Upload an image or paste an external/uploaded URL.',
}) {
  const [uploading, setUploading] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [mediaItems, setMediaItems] = useState([]);
  const [error, setError] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await api.uploadMedia(file);
      onChange(res.data.url);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const toggleGallery = async () => {
    if (!galleryOpen) {
      try {
        const res = await api.getAdminMedia();
        setMediaItems(res.data || []);
      } catch {
        setMediaItems([]);
      }
    }
    setGalleryOpen((prev) => !prev);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
        {label}
      </label>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/image.png or https://..."
          className="min-w-[200px] flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#0052FF]"
        />

        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#050914] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0052FF]">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={handleFileUpload}
            disabled={uploading}
          />
        </label>

        <button
          type="button"
          onClick={toggleGallery}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ImageIcon className="h-3.5 w-3.5" />
          Library
        </button>
      </div>

      {helperText && <p className="text-xs text-slate-500">{helperText}</p>}
      {error && <p className="text-xs text-rose-600">{error}</p>}

      {value && (
        <div className="flex items-center gap-3 pt-1">
          <img
            src={resolveAssetUrl(value)}
            alt="Preview"
            className="h-14 w-20 rounded-lg border border-slate-200 object-cover"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs font-semibold text-rose-600 hover:underline"
          >
            Clear image
          </button>
        </div>
      )}

      {galleryOpen && (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
          {mediaItems.length === 0 ? (
            <p className="text-xs text-slate-500">
              No uploaded images in library yet.
            </p>
          ) : (
            <div className="grid max-h-48 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6">
              {mediaItems.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => {
                    onChange(item.url);
                    setGalleryOpen(false);
                  }}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white hover:border-[#0052FF]"
                >
                  <img
                    src={resolveAssetUrl(item.url)}
                    alt={item.originalName}
                    className="h-14 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

