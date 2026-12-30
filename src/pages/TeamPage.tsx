import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TEAM_ROLE_SLOTS } from '../data/company';
import SectionHeader from '../components/common/SectionHeader';

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#F5F5F7]/12 pb-10">
          <SectionHeader
            eyebrow="Team"
            title="Disciplines behind Convico"
            description="No invented team names or biographies are published in this prototype. Verified profiles will populate these roles before public launch."
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {TEAM_ROLE_SLOTS.map((slot, idx) => (
            <div
              key={slot.role}
              className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6"
            >
              <span className="font-mono-label text-[11px] text-[#F0B26A]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display mt-2 text-2xl font-normal text-[#F5F5F7]">
                {slot.role}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F5F7]/80">
                {slot.focus}
              </p>
              <p className="mt-4 border-t border-[#F5F5F7]/10 pt-3 text-[11px] text-[#8E8E98]">
                {slot.status}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-[#F5F5F7]/12 pt-10">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] hover:bg-[#F5C387]"
          >
            Collaborate With Us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
