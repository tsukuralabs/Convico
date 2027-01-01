import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TEAM_ROLE_SLOTS } from '../data/companyData';
import SectionHeader from '../../../components/common/SectionHeader';

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-white/[0.08] pb-8">
          <SectionHeader
            eyebrow="Team"
            title="Disciplines behind Convico"
            description="No invented team names or biographies are published in this prototype. Verified profiles will populate these roles before public launch."
          />
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {TEAM_ROLE_SLOTS.map((slot, idx) => (
            <div
              key={slot.role}
              className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6"
            >
              <span className="font-mono-label text-[11px] font-semibold text-[#C3A2F7]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display mt-2 text-2xl font-medium tracking-[-0.015em] text-white">
                {slot.role}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                {slot.focus}
              </p>
              <p className="mt-4 border-t border-white/[0.08] pt-3 text-[11px] text-white/50">
                {slot.status}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-8">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
          >
            Collaborate With Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
