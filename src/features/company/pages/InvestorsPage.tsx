import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { INVESTOR_NOTES } from '../data/companyData';
import { isValidEmail } from '../../../utils/validation';
import SectionHeader from '../../../components/common/SectionHeader';

export default function InvestorsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email)) {
      setError('Enter your name and a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-white/[0.08] pb-8">
          <SectionHeader
            eyebrow="Investors"
            title="Investor enquiries"
            description="For investor enquiries or a product walkthrough, reach out directly to our founding team."
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            {INVESTOR_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6"
              >
                <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-white">
                  {note.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {note.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.1] bg-[#111017] p-7 sm:p-8">
              <p className="eyebrow">Walkthrough Request</p>
              <h3 className="font-display mt-2 text-3xl font-medium tracking-[-0.015em] text-white">
                Start a conversation
              </h3>

              {submitted ? (
                <div className="mt-7 rounded-xl border border-[#B892F2]/30 bg-[#09080C] p-5">
                  <p className="text-sm font-semibold text-white">
                    Enquiry noted — email us directly
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    Thank you, {name}. Send your message directly to{' '}
                    <a href="mailto:ayushman@convico.in" className="text-[#C3A2F7] underline">
                      ayushman@convico.in
                    </a>{' '}
                    for the fastest response.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setOrg('');
                      setMessage('');
                    }}
                    className="mt-5 cursor-pointer rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09080C]"
                  >
                    Submit another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="inv-name" className="eyebrow block text-[11px]">
                      Name *
                    </label>
                    <input
                      id="inv-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inv-email" className="eyebrow block text-[11px]">
                        Email *
                      </label>
                      <input
                        id="inv-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@firm.com"
                        className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="inv-org" className="eyebrow block text-[11px]">
                        Organization
                      </label>
                      <input
                        id="inv-org"
                        type="text"
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        placeholder="Optional"
                        className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="inv-message" className="eyebrow block text-[11px]">
                      Notes
                    </label>
                    <textarea
                      id="inv-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What would you like to discuss?"
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="flex items-center gap-2 text-xs text-[#D4B8FF]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
                  >
                    Send Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
