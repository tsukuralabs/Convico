import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import type { PolicyBlock } from '../types/legal.types';

function renderPolicyText(text: string) {
  const parts = text.split(/(Section 7|Section 13)/g);
  return parts.map((part, idx) => {
    if (part === 'Section 7') {
      return (
        <a
          key={`${part}-${idx}`}
          href="#data-retention-and-account-deletion"
          className="text-[#C3A2F7] underline decoration-[#C3A2F7]/35 underline-offset-4 transition-colors hover:text-[#E2D1FF] hover:decoration-[#E2D1FF]"
        >
          {part}
        </a>
      );
    }
    if (part === 'Section 13') {
      return (
        <a
          key={`${part}-${idx}`}
          href="#grievance-redressal"
          className="text-[#C3A2F7] underline decoration-[#C3A2F7]/35 underline-offset-4 transition-colors hover:text-[#E2D1FF] hover:decoration-[#E2D1FF]"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

interface PolicyBlockRendererProps {
  block: PolicyBlock;
}

export default function PolicyBlockRenderer({ block }: PolicyBlockRendererProps) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p
          className={
            block.emphasis === 'strong'
              ? 'text-[14.5px] font-medium leading-[1.72] text-white/90 sm:text-[15px]'
              : 'text-[14.5px] leading-[1.75] text-white/68 sm:text-[15px]'
          }
        >
          {renderPolicyText(block.text)}
        </p>
      );

    case 'bullets':
      return (
        <ul className="space-y-2.5 pl-1">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[14.5px] leading-[1.7] text-white/68 sm:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B892F2]/80"
              />
              <span>
                {item.label && (
                  <strong className="font-semibold text-white/92">{item.label}: </strong>
                )}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      );

    case 'numbered':
      return (
        <ol className="space-y-2.5">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 text-[14.5px] leading-[1.7] text-white/68 sm:text-[15px]"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[11px] font-semibold tabular-nums text-[#C3A2F7]">
                {idx + 1}
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      );

    case 'placeholder':
      return (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300/25 bg-amber-300/[0.05] px-4 py-3.5 text-[13.5px] leading-[1.6] text-amber-100/90">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/90" />
          <div>
            {block.label && (
              <span className="font-semibold text-amber-100">{block.label}: </span>
            )}
            <span className="font-medium tracking-[0.01em]">{block.text}</span>
          </div>
        </div>
      );

    case 'keyValue':
      return (
        <dl className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111017]">
          {block.items.map((item) => (
            <div
              key={item.label}
              className="grid gap-1.5 px-5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45 sm:col-span-4">
                {item.label}
              </dt>
              <dd className="text-[14px] leading-relaxed text-white/85 sm:col-span-8">
                {item.href ? (
                  item.href.startsWith('/') ? (
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 font-medium text-[#C3A2F7] transition-colors hover:text-[#E2D1FF]"
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={
                        item.href.startsWith('http') ? 'noopener noreferrer' : undefined
                      }
                      className="inline-flex items-center gap-1.5 font-medium text-[#C3A2F7] transition-colors hover:text-[#E2D1FF]"
                    >
                      {item.value}
                      {item.href.startsWith('http') && (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      )}
                    </a>
                  )
                ) : item.isPlaceholder ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/25 bg-amber-300/[0.06] px-2.5 py-0.5 text-[12.5px] font-medium text-amber-100/90">
                    <AlertTriangle className="h-3 w-3 shrink-0 text-amber-300/90" />
                    {item.value}
                  </span>
                ) : (
                  <span className="font-medium text-white/92">{item.value}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}
