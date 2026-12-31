import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { VISION_THEMES } from '../data/company';
import SectionHeader from '../components/common/SectionHeader';

export default function VisionPage() {
  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-white/[0.08] pb-8">
          <SectionHeader
            eyebrow="Vision"
            title="Fiction shaped like a late-night conversation."
          />
        </div>

        <div className="divide-y divide-white/[0.08]">
          {VISION_THEMES.map((theme, idx) => (
            <article key={theme.label} className="grid gap-5 py-8 sm:grid-cols-12 sm:py-9">
              <div className="sm:col-span-5">
                <span className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[#C3A2F7]">
                  {String(idx + 1).padStart(2, '0')} · {theme.label}
                </span>
                <h2 className="font-display mt-2 text-3xl font-medium leading-tight tracking-[-0.015em] text-white">
                  {theme.title}
                </h2>
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-white/65 sm:col-span-7 sm:text-[15px]">
                {theme.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/[0.1] bg-[#111017] p-7">
          <p className="eyebrow text-[#C3A2F7]">Prototype Transparency</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
            Convico’s web prototype focuses on story discovery, character introduction,
            and guided chat-based storytelling without speculative claims or fabricated
            milestones.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
            >
              Explore Stories
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="glass-outline-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
