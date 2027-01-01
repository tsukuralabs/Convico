import { ArrowUpRight, Mail } from 'lucide-react';
import { APP_CONFIG } from '../../../config/appConfig';
import { buildGmailComposeUrl } from '../../../utils/mail';

export default function ContactInfoColumn() {
  const directGmailUrl = buildGmailComposeUrl(APP_CONFIG.supportEmail);

  return (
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
  );
}
