import { resolveAssetUrl } from '../../services/api';

export default function BrandLogo({
  logoUrl = '',
  companyName = 'Zentra Technologies',
  dark = false,
  showTagline = false,
  tagline = 'Innovation That Drives Growth.',
}) {
  const imageSrc = logoUrl ? resolveAssetUrl(logoUrl) : '/zentra-logo.jpg';

  return (
    <div className="flex items-center gap-3">
      <img
        src={imageSrc}
        alt={companyName}
        className="h-11 w-11 rounded-full bg-[#050914] object-cover ring-2 ring-[#00D4FF]/60 shadow-[0_0_16px_rgba(0,212,255,0.28)]"
      />
      <div className="leading-tight">
        <span
          className={`block font-display text-lg font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-[#050914]'
          }`}
        >
          {companyName}
        </span>
        {showTagline && (
          <span
            className={`block text-[11px] font-medium ${
              dark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {tagline}
          </span>
        )}
      </div>
    </div>
  );
}
