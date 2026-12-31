import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';

const TOPICS = [
  'Storytelling & Creative Partnership',
  'Prototype Feedback',
  'Press or Media',
  'Business & Distribution',
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError('Complete your name, email address, and message.');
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
            eyebrow="Contact"
            title="Write to Convico"
            description="Reach out for storytelling collaborations, partnerships, or feedback on the interactive prototype."
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
              <p className="eyebrow text-[10px] text-[#C3A2F7]">Storytellers</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Writers interested in adapting fiction or character worlds into chat-based
                narratives.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
              <p className="eyebrow text-[10px] text-[#C3A2F7]">Partnerships</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Creative studios, communities, and distribution collaborators.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
              <p className="eyebrow text-[10px] text-[#C3A2F7]">Direct Inbox</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Verified public email addresses will be added prior to launch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.1] bg-[#111017] p-7 sm:p-8">
              {submitted ? (
                <div className="rounded-xl border border-[#B892F2]/30 bg-[#09080C] p-5">
                  <p className="text-sm font-semibold text-white">
                    Message recorded locally (prototype simulation)
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    Thank you, {name}. Topic noted: {topic}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-5 cursor-pointer rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#09080C]"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="eyebrow block text-[10px]">
                        Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="eyebrow block text-[10px]">
                        Email *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-topic" className="eyebrow block text-[10px]">
                      Topic
                    </label>
                    <select
                      id="c-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white focus:border-[#B892F2] focus:outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t} className="bg-[#09080C]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="eyebrow block text-[10px]">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your idea, question, or feedback…"
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-sm text-white placeholder-white/40 focus:border-[#B892F2] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="flex items-center gap-1.5 text-xs text-[#D4B8FF]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
                  >
                    Send Message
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
