import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2, Trash2 } from 'lucide-react';
import { APP_CONFIG } from '../../../config/appConfig';

const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) || 'https://api.convico.in';

type Step = 'email' | 'otp' | 'done';

export default function DeleteAccountPage() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const doneHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (step === 'otp') {
      inputRefs.current[0]?.focus();
    } else if (step === 'done') {
      doneHeadingRef.current?.focus();
    }
  }, [step]);

  const handleRequestOtp = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/user/deletion-otp/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await res.json().catch(() => ({}))) as { detail?: string };
      if (!res.ok) {
        throw new Error(data.detail || 'Could not send verification code. Please check your email and try again.');
      }
      setStep('otp');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send verification code.');
    } finally {
      setBusy(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value) || value.length > 1) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', ''];
    for (let i = 0; i < pasted.length; i += 1) next[i] = pasted[i];
    setOtp(next);
    inputRefs.current[Math.min(pasted.length, 3)]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyDelete = async (e: FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length !== 4) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/user/deletion-otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), otp_code: code }),
      });
      const data = (await res.json().catch(() => ({}))) as { detail?: string };
      if (!res.ok) {
        throw new Error(data.detail || 'Invalid or expired verification code.');
      }
      setStep('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] bg-[#09080C] px-4 py-20 text-[#F4F2F8] sm:px-6">
      <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-[#12101A]/90 p-6 shadow-2xl backdrop-blur sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">
            {step === 'done' ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-400" aria-hidden="true" />
            ) : (
              <Trash2 className="h-7 w-7 text-rose-400" aria-hidden="true" />
            )}
          </div>
          <h1
            ref={doneHeadingRef}
            tabIndex={-1}
            className="font-display text-2xl font-medium tracking-tight outline-none sm:text-3xl"
          >
            {step === 'done' ? 'Account Deleted' : 'Delete Account'}
          </h1>
          <p
            role={step === 'done' ? 'status' : undefined}
            aria-live={step === 'done' ? 'polite' : undefined}
            className="mt-2 text-sm leading-relaxed text-[#948FA6]"
          >
            {step === 'email' &&
              'Enter the Google email linked to your Convico account to receive a 4-digit deletion code.'}
            {step === 'otp' && `Enter the 4-digit verification code sent to ${email.trim()}.`}
            {step === 'done' &&
              'Your Convico account and associated personal data have been removed from our active systems. Automated encrypted backups are purged within 30 days.'}
          </p>
        </div>

        {step !== 'done' && (
          <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-[#948FA6]">
            <p className="font-medium text-[#F4F2F8]/90">What happens when you delete your account:</p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>
                <strong className="text-[#F4F2F8]/80">Deleted immediately:</strong> profile, custom stories, playthrough sessions, turns, memories, feedback, reminders, and Moment balance.
              </li>
              <li>
                <strong className="text-[#F4F2F8]/80">Retained where legally required:</strong> anonymised billing lifecycle records (for tax, accounting, and fraud prevention).
              </li>
              <li>
                <strong className="text-[#F4F2F8]/80">Backups:</strong> automated encrypted backups are purged within 30 days.
              </li>
            </ul>
            <p className="mt-2">
              You can also delete directly in-app via <strong className="text-[#F4F2F8]/80">Profile → Settings → Delete Account</strong>. Guest accounts are temporary and cleared by uninstalling the app or clearing app data.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-rose-200"
          >
            {error}
          </div>
        )}

        {step === 'email' && (
          <form onSubmit={handleRequestOtp} className="space-y-5">
            <div>
              <label htmlFor="delete-email" className="mb-2 block text-sm font-medium text-[#F4F2F8]/85">
                Email Address
              </label>
              <input
                id="delete-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-[#948FA6]/60 focus:border-[#C3A2F7] focus:outline-none focus:ring-2 focus:ring-[#C3A2F7]/30"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#09080C] transition hover:bg-[#F3EEFC] disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {busy ? 'Sending Code...' : 'Send Verification Code'}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyDelete} className="space-y-6">
            <div className="flex justify-center gap-3">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  aria-label={`Digit ${idx + 1}`}
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onPaste={handleOtpPaste}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  className="h-14 w-12 rounded-xl border border-white/15 bg-white/[0.04] text-center text-2xl font-semibold text-white focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/30 sm:h-16 sm:w-14"
                />
              ))}
            </div>
            <button
              type="submit"
              disabled={busy || otp.some((d) => !d)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:bg-white/10 disabled:text-[#948FA6]"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {busy ? 'Deleting Account...' : 'Confirm Permanent Deletion'}
            </button>
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setStep('email');
                  setOtp(['', '', '', '']);
                  setError(null);
                }}
                className="text-xs text-[#948FA6] transition hover:text-white"
              >
                Use a different email address
              </button>
            </div>
          </form>
        )}

        {step === 'done' && (
          <Link
            to="/"
            className="flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#09080C] transition hover:bg-[#F3EEFC]"
          >
            Back to Home
          </Link>
        )}

        <p className="mt-7 border-t border-white/10 pt-5 text-center text-xs leading-relaxed text-[#948FA6]">
          Need help? Email{' '}
          <a href={`mailto:${APP_CONFIG.grievanceEmail}`} className="text-[#C3A2F7] underline">
            {APP_CONFIG.grievanceEmail}
          </a>{' '}
          (processed within 7 business days). Read our{' '}
          <Link to="/privacy-policy" className="text-[#C3A2F7] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
