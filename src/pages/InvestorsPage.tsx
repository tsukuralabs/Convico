import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { INVESTOR_NOTES } from '../data/company';
import SectionHeader from '../components/common/SectionHeader';

export default function InvestorsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Enter your name and a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#F5F5F7]/12 pb-10">
          <SectionHeader
            eyebrow="Investors"
            title="Investor enquiries"
            description="No funding history, revenue, or traction metrics are published in this prototype."
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            {INVESTOR_NOTES.map((note) => (
              <div
                key={note.title}
                className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6"
              >
                <h2 className="font-display text-2xl font-normal text-[#F5F5F7]">
                  {note.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">
                  {note.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#F5F5F7]/12 bg-[#0F0F14] p-7 sm:p-9">
              <p className="eyebrow text-[#F0B26A]">Walkthrough Request</p>
              <h3 className="font-display mt-2 text-3xl font-normal text-[#F5F5F7]">
                Start a conversation
              </h3>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-[#F0B26A]/30 bg-[#070709] p-5">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Enquiry saved locally (prototype simulation)
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E98]">
                    Thank you, {name}. Connect a backend form endpoint before public launch.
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
                    className="mt-5 cursor-pointer rounded-full bg-[#F0B26A] px-4 py-2 text-xs font-semibold text-[#070709]"
                  >
                    Submit another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label htmlFor="inv-name" className="eyebrow block text-[10px]">
                      Name *
                    </label>
                    <input
                      id="inv-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E98]/65 focus:border-[#F0B26A] focus:outline-none"
                    />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inv-email" className="eyebrow block text-[10px]">
                        Email *
                      </label>
                      <input
                        id="inv-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@firm.com"
                        className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E98]/65 focus:border-[#F0B26A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="inv-org" className="eyebrow block text-[10px]">
                        Organization
                      </label>
                      <input
                        id="inv-org"
                        type="text"
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        placeholder="Optional"
                        className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E98]/65 focus:border-[#F0B26A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="inv-message" className="eyebrow block text-[10px]">
                      Notes
                    </label>
                    <textarea
                      id="inv-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="What would you like to discuss?"
                      className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E98]/65 focus:border-[#F0B26A] focus:outline-none"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="flex items-center gap-1.5 text-xs text-[#F0B26A]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] hover:bg-[#F5C387]"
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
