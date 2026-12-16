import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';
import SeoHead from '../../components/common/SeoHead';
import { api } from '../../services/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      const res = await api.forgotPassword({ email });
      setMessage(
        res.message ||
          'If an administrator account matches that email address, a password reset link has been sent.'
      );
      setEmail('');
    } catch (err) {
      setError(err.message || 'Unable to process request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead title="Forgot Password | Zentra Technologies Admin" />
      <div className="flex min-h-screen flex-col justify-center bg-[#050914] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/admin/login"
            className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Admin Sign In
          </Link>

          <div className="rounded-2xl border border-white/10 bg-[#0B1328] p-8 shadow-2xl">
            <BrandLogo dark />
            <h1 className="mt-5 font-display text-2xl font-bold">
              Password Recovery
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Enter your registered administrator email address to receive a
              time-limited verification link.
            </p>

            {message && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{message}</span>
              </div>
            )}

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Administrator Email
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@zentratechnologies.com"
                    className="w-full rounded-xl border border-white/15 bg-[#050914] py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-[#0052FF]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-zentra-gradient py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? 'Sending Reset Link...' : 'Send Verification Link'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

