import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
} from 'lucide-react';
import { APP_CONFIG, buildGmailComposeUrl } from '../config/appLinks';
import { LAYOUT } from '../theme/theme';
import WordReveal from '../components/common/WordReveal';
import CustomSelect from '../components/common/CustomSelect';

const TOPICS = [
  'Customer Support',
  'Bug Report or Technical Issue',
  'Storytelling & Creative Partnership',
  'Account or Privacy Request',
  'General Feedback',
] as const;

interface SubmittedDraft {
  name: string;
  email: string;
  topic: string;
  subject: string;
  body: string;
  gmailUrl: string;
}

const INPUT_CLASSES =
  'mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-[14px] text-[#F4F2F8] placeholder-[#948FA6]/70 transition-colors duration-200 focus:border-[#C3A2F7] focus:outline-none motion-reduce:transition-none';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedDraft | null>(null);
  const [copied, setCopied] = useState(false);

  const directGmailUrl = buildGmailComposeUrl(APP_CONFIG.supportEmail);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 10) {
      setError('Please enter a brief message (at least 10 characters).');
      return;
    }

    setError(null);
    setCopied(false);

    const emailSubject = cleanSubject
      ? `[${topic}] ${cleanSubject}`
      : `[Convico] ${topic} — ${cleanName}`;

    const emailBody = [
      cleanMessage,
      '',
      '—',
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Topic: ${topic}`,
    ].join('\n');

    const gmailUrl = buildGmailComposeUrl(
      APP_CONFIG.supportEmail,
      emailSubject,
      emailBody
    );

    setSubmitted({
      name: cleanName,
      email: cleanEmail,
      topic,
      subject: emailSubject,
      body: emailBody,
      gmailUrl,
    });

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    const text = `To: ${APP_CONFIG.supportEmail}\nSubject: ${submitted.subject}\n\n${submitted.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setTopic(TOPICS[0]);
    setSubject('');
    setMessage('');
    setError(null);
    setCopied(false);
  };

  return (
    <main className="min-h-screen bg-[#09080C] text-[#F4F2F8]">
      {/* Editorial Header */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pb-12 pt-28 sm:pb-14 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 76% 18%, rgba(184,146,242,0.14) 0%, rgba(139,95,214,0.04) 42%, transparent 72%)',
          }}
        />
        <div className={`${LAYOUT.containerClass} relative z-10`}>
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <WordReveal as="span" immediate text="Contact" className="eyebrow" />
              <span aria-hidden="true" className="h-px w-16 bg-white/15" />
            </div>

            <WordReveal
              as="h1"
              immediate
              staggerMs={60}
              baseDelayMs={80}
              className="font-display mt-5 text-[46px] font-medium leading-[1.02] tracking-[-0.02em] text-white sm:text-[60px] lg:text-[66px]"
            >
              Write to <span className="lavender-accent italic font-normal">Convico</span>
            </WordReveal>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-[#948FA6] sm:text-[16px]">
              Questions about a story, technical issues, or creative ideas? Send us a note
              and we&apos;ll prepare your message directly in Gmail.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <section className={`${LAYOUT.containerClass} py-12 sm:py-16 lg:py-20`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Editorial Info (no heavy stacked boxes) */}
          <div className="divide-y divide-white/[0.08] lg:col-span-5">
            <div className="pb-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#948FA6]">
                Direct Support
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.68] text-[#F4F2F8]/72">
                Prefer to write directly? Open a new draft to our support team in Gmail.
              </p>
              <a
                href={directGmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email ${APP_CONFIG.supportEmail} via Gmail (opens in a new tab)`}
                className="link-hover mt-4 inline-flex items-center gap-2 text-[14.5px] font-medium text-[#C3A2F7] motion-reduce:transition-none"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                <span>{APP_CONFIG.supportEmail}</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="py-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#948FA6]">
                How We Can Help
              </h2>
              <ul className="mt-4 space-y-2 text-[14px] leading-[1.68] text-[#948FA6]">
                <li>Account access, story progress, and Moments enquiries</li>
                <li>Bug reports or technical feedback on the Android app</li>
                <li>Storytelling collaborations and creative partnerships</li>
              </ul>
            </div>

            <div className="pt-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#948FA6]">
                Company Details
              </h2>
              <p className="mt-4 text-[14px] font-medium text-[#F4F2F8]/88">
                {APP_CONFIG.developer}
              </p>
              <p className="mt-2 text-[12.5px] text-[#948FA6]">CIN: {APP_CONFIG.cin}</p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/[0.1] bg-[#111017] p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#C3A2F7]"
                    />
                    <div>
                      <h2 className="font-display text-[28px] font-medium leading-tight text-white sm:text-[32px]">
                        Ready to send in Gmail
                      </h2>
                      <p className="mt-2 text-[14px] leading-[1.68] text-[#948FA6]">
                        Thank you, <span className="text-white">{submitted.name}</span>.
                        We opened a pre-filled draft to{' '}
                        <span className="text-[#C3A2F7]">{APP_CONFIG.supportEmail}</span>{' '}
                        in a new tab. If it didn&apos;t open automatically, use the button
                        below.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#09080C] p-5 text-[13px] leading-relaxed">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#948FA6]">
                      Draft Summary
                    </p>
                    <p className="mt-2 font-medium text-white">{submitted.subject}</p>
                    <p className="mt-2 whitespace-pre-wrap text-[#948FA6]">
                      {submitted.body}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={submitted.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-colors duration-200 hover:bg-[#F3EEFC] motion-reduce:transition-none"
                    >
                      <span>Open Gmail</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="glass-outline-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[13px] font-medium text-white motion-reduce:transition-none"
                    >
                      {copied ? (
                        <>
                          <Check aria-hidden="true" className="h-4 w-4 text-[#C3A2F7]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="h-4 w-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="link-hover ml-auto cursor-pointer text-[13px] font-medium text-[#948FA6] hover:text-white motion-reduce:transition-none"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="font-display text-[28px] font-medium leading-tight text-white sm:text-[32px]">
                      Send a message
                    </h2>
                    <p className="mt-2 text-[13.5px] text-[#948FA6]">
                      Fields marked with <span className="text-[#C3A2F7]">*</span> are
                      required.
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="eyebrow block text-[11px]">
                        Full Name <span className="text-[#C3A2F7]">*</span>
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(error && !name.trim())}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Your name"
                        className={INPUT_CLASSES}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="eyebrow block text-[11px]">
                        Email Address <span className="text-[#C3A2F7]">*</span>
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(
                          error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                        )}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="you@example.com"
                        className={INPUT_CLASSES}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        id="c-topic-label"
                        htmlFor="c-topic"
                        className="eyebrow block text-[11px]"
                      >
                        Topic
                      </label>
                      <CustomSelect
                        id="c-topic"
                        labelId="c-topic-label"
                        options={TOPICS}
                        value={topic}
                        onChange={setTopic}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="eyebrow block text-[11px]">
                        Subject <span className="text-[#948FA6]/60">(optional)</span>
                      </label>
                      <input
                        id="c-subject"
                        name="subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Short summary"
                        className={INPUT_CLASSES}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="eyebrow block text-[11px]">
                      Message <span className="text-[#C3A2F7]">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows={5}
                      required
                      aria-invalid={Boolean(error && message.trim().length < 10)}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Tell us how we can help…"
                      className={INPUT_CLASSES}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 text-[13px] text-[#D4B8FF]"
                    >
                      <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all duration-200 hover:bg-[#F3EEFC] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                    >
                      <span>Continue in Gmail</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                      />
                    </button>
                    <p className="text-[12px] text-[#948FA6]">
                      Opens a pre-filled draft to {APP_CONFIG.supportEmail}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
