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
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#F5F5F7]/12 pb-10">
          <SectionHeader
            eyebrow="Contact"
            title="Write to Convico"
            description="Reach out for storytelling collaborations, partnerships, or feedback on the interactive prototype."
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
              <p className="eyebrow text-[10px] text-[#F0B26A]">Storytellers</p>
              <p className="mt-2 text-sm leading-relaxed text-[#8E8E98]">
                Writers interested in adapting fiction or character worlds into chat-based
                narratives.
              </p>
            </div>
            <div className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
              <p className="eyebrow text-[10px] text-[#F0B26A]">Partnerships</p>
              <p className="mt-2 text-sm leading-relaxed text-[#8E8E98]">
                Creative studios, communities, and distribution collaborators.
              </p>
            </div>
            <div className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
              <p className="eyebrow text-[10px] text-[#F0B26A]">Direct Inbox</p>
              <p className="mt-2 text-sm leading-relaxed text-[#8E8E98]">
                Verified public email addresses will be added prior to launch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F5F5F7]/12 bg-[#0F0F14] p-7 sm:p-9">
              {submitted ? (
                <div className="rounded-xl border border-[#F0B26A]/30 bg-[#070709] p-5">
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Message recorded locally (prototype simulation)
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E98]">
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
                    className="mt-5 cursor-pointer rounded-full bg-[#F0B26A] px-4 py-2 text-xs font-semibold text-[#070709]"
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
                        className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E98]/65 focus:border-[#F0B26A] focus:outline-none"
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
                        className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#8E8E98]/65 focus:border-[#F0B26A] focus:outline-none"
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
                      className="mt-2 w-full rounded-xl border border-[#F5F5F7]/14 bg-[#070709] px-4 py-3 text-sm text-[#F5F5F7] focus:border-[#F0B26A] focus:outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t} className="bg-[#070709]">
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
