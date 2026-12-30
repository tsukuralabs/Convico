import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_PILLARS } from '../data/company';
import SectionHeader from '../components/common/SectionHeader';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#F5F5F7]/12 pb-10">
          <SectionHeader
            eyebrow="About Convico"
            title="Stories experienced through conversation."
          />
          <div className="mt-8 grid gap-6 text-sm leading-relaxed text-[#8E8E98] sm:grid-cols-2 sm:text-[15px]">
            <p>
              Convico is a mobile interactive storytelling platform where fictional
              worlds unfold directly through character dialogue — built for readers
              and listeners who want to step inside a scene rather than skim a feed.
            </p>
            <p>
              This website is a discovery prototype showcasing sample stories,
              character introductions, simulated chat previews, and configurable
              mobile app continuation links.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {COMPANY_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6"
            >
              <span className="font-mono-label text-[11px] text-[#F0B26A]">
                {pillar.index}
              </span>
              <h2 className="font-display mt-3 text-2xl font-normal text-[#F5F5F7]">
                {pillar.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-5 border-t border-[#F5F5F7]/12 pt-10">
          <Link
            to="/vision"
            className="inline-flex items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] hover:bg-[#F5C387]"
          >
            Read Our Vision
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 rounded-full border border-[#F5F5F7]/20 px-5 py-3 text-sm font-medium text-[#F5F5F7] hover:border-[#F0B26A] hover:text-[#F0B26A]"
          >
            Explore Stories
          </Link>
        </div>
      </div>
    </main>
  );
}
