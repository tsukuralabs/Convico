import { ArrowUpRight, Check, CheckCircle2, Copy } from 'lucide-react';
import { APP_CONFIG } from '../../../config/appConfig';
import type { SubmittedContactDraft } from '../hooks/useContactForm';

interface ContactSubmittedCardProps {
  submitted: SubmittedContactDraft;
  copied: boolean;
  onCopy: () => void;
  onReset: () => void;
}

export default function ContactSubmittedCard({
  submitted,
  copied,
  onCopy,
  onReset,
}: ContactSubmittedCardProps) {
  return (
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
          onClick={onCopy}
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
          onClick={onReset}
          className="link-hover ml-auto cursor-pointer text-[13px] font-medium text-[#948FA6] hover:text-white motion-reduce:transition-none"
        >
          Send another message
        </button>
      </div>
    </div>
  );
}
