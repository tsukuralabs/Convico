import { AlertCircle, ArrowUpRight } from 'lucide-react';
import { APP_CONFIG } from '../../../config/appConfig';
import { LAYOUT } from '../../../config/themeConfig';
import { isValidEmail } from '../../../utils/validation';
import WordReveal from '../../../components/motion/WordReveal';
import CustomSelect from '../../../components/common/CustomSelect';
import ContactInfoColumn from '../components/ContactInfoColumn';
import ContactSubmittedCard from '../components/ContactSubmittedCard';
import { CONTACT_TOPICS, useContactForm } from '../hooks/useContactForm';

const INPUT_CLASSES =
  'mt-2 w-full rounded-xl border border-white/[0.12] bg-[#09080C] px-4 py-3 text-[14px] text-[#F4F2F8] placeholder-[#948FA6]/70 transition-colors duration-200 focus:border-[#C3A2F7] focus:outline-none motion-reduce:transition-none';

export default function ContactPage() {
  const {
    name,
    setName,
    email,
    setEmail,
    topic,
    setTopic,
    subject,
    setSubject,
    message,
    setMessage,
    error,
    clearError,
    submitted,
    copied,
    handleSubmit,
    handleCopyMessage,
    handleReset,
  } = useContactForm();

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
          <ContactInfoColumn />

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/[0.1] bg-[#111017] p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <ContactSubmittedCard
                  submitted={submitted}
                  copied={copied}
                  onCopy={handleCopyMessage}
                  onReset={handleReset}
                />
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
                          clearError();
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
                        aria-invalid={Boolean(error && !isValidEmail(email))}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError();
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
                        options={CONTACT_TOPICS}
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
                        clearError();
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
