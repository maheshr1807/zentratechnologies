import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import BrandLogo from '../common/BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { settings, currency, setCurrency } = useSettings();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <BrandLogo
            logoUrl={settings?.logoUrl}
            companyName={settings?.companyName || 'Zentra Technologies'}
            tagline={settings?.tagline || 'Innovation That Drives Growth.'}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0052FF]/10 text-[#0052FF]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#050914]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            className="flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Currency selector"
          >
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={`rounded-md px-2.5 py-1 transition ${
                currency === 'INR'
                  ? 'bg-[#050914] text-white'
                  : 'text-slate-600 hover:text-[#050914]'
              }`}
            >
              INR ₹
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`rounded-md px-2.5 py-1 transition ${
                currency === 'USD'
                  ? 'bg-[#050914] text-white'
                  : 'text-slate-600 hover:text-[#050914]'
              }`}
            >
              USD $
            </button>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-zentra-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
          >
            Start Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#0052FF]/10 text-[#0052FF]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`rounded-md px-2.5 py-1 ${
                  currency === 'INR' ? 'bg-[#050914] text-white' : 'text-slate-600'
                }`}
              >
                INR ₹
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`rounded-md px-2.5 py-1 ${
                  currency === 'USD' ? 'bg-[#050914] text-white' : 'text-slate-600'
                }`}
              >
                USD $
              </button>
            </div>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zentra-gradient px-4 py-2 text-sm font-semibold text-white"
            >
              Start Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

