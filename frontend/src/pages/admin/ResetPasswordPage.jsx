import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';
import SeoHead from '../../components/common/SeoHead';
import { api } from '../../services/api';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [verifying, setVerifying] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api
      .verifyResetToken(token)
      .then(() => setTokenValid(true))
      .catch((err) =>
        setError(err.message || 'Invalid or expired password reset link.')
      )
      .finally(() => setVerifying(false));
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.resetPassword(token, { password });
      setSuccess(
        res.message ||
          'Password reset successfully. Redirecting to admin login...'
      );
      setTimeout(() => navigate('/admin/login', { replace: true }), 2000);
    } catch (err) {
      setError(err.message || 'Failed to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead title="Reset Password | Zentra Technologies Admin" />
      <div className="flex min-h-screen flex-col justify-center bg-[#050914] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-[#0B1328] p-8 shadow-2xl">
          <BrandLogo dark />
          <h1 className="mt-5 font-display text-2xl font-bold">
            Set New Admin Password
          </h1>

          {verifying ? (
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-300">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#0052FF] border-t-transparent" />
              <span>Verifying reset token...</span>
            </div>
          ) : !tokenValid ? (
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
              <Link
                to="/admin/forgot-password"
                className="inline-block text-sm font-semibold text-[#00B8FF] hover:text-blue-400"
              >
                Request a new password reset link
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {success && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{success}</span>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  New Password (min 8 chars)
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050914] px-4 py-2.5 text-sm text-white outline-none focus:border-[#0052FF]"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Confirm New Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050914] px-4 py-2.5 text-sm text-white outline-none focus:border-[#0052FF]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || Boolean(success)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-zentra-gradient py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:opacity-60"
              >
                <KeyRound className="h-4 w-4" />
                {submitting ? 'Updating Password...' : 'Reset Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

