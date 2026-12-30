import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { VISION_THEMES } from '../data/company';
import SectionHeader from '../components/common/SectionHeader';

export default function VisionPage() {
  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#F5F5F7]/12 pb-10">
          <SectionHeader
            eyebrow="Vision"
            title="Fiction shaped like a late-night conversation."
          />
        </div>

        <div className="divide-y divide-[#F5F5F7]/12">
          {VISION_THEMES.map((theme, idx) => (
            <article key={theme.label} className="grid gap-6 py-10 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#F0B26A]">
                  {String(idx + 1).padStart(2, '0')} · {theme.label}
                </span>
                <h2 className="font-display mt-2 text-3xl font-normal leading-tight text-[#F5F5F7]">
                  {theme.title}
                </h2>
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-[#8E8E98] sm:col-span-7 sm:text-[15px]">
                {theme.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#F5F5F7]/12 bg-[#0F0F14] p-7">
          <p className="eyebrow text-[#F0B26A]">Prototype Transparency</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8E8E98]">
            Convico’s web prototype focuses on story discovery, character introduction,
            and guided chat-based storytelling without speculative claims or fabricated
            milestones.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/#enter-story"
              className="inline-flex items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] hover:bg-[#F5C387]"
            >
              Try a Story
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F5F7]/20 px-5 py-3 text-sm font-medium text-[#F5F5F7] hover:border-[#F0B26A] hover:text-[#F0B26A]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
