import SectionHeader from '../components/common/SectionHeader';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export default function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="border-b border-white/[0.08] pb-7">
            <SectionHeader
              eyebrow="Legal"
              title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            />
          </div>

          <div className="mt-8 space-y-5 text-sm leading-relaxed text-white/65">
            {isPrivacy ? (
              <>
                <section className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-white">
                    1. Prototype Data Handling
                  </h2>
                  <p className="mt-2.5">
                    Interactive story previews run strictly inside the browser and may be
                    saved locally in localStorage so progress persists in the mobile app
                    handoff modal.
                  </p>
                </section>
                <section className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-white">
                    2. Enquiry Forms
                  </h2>
                  <p className="mt-2.5">
                    Contact and investor forms simulate submission locally without transmitting
                    external emails. Replace with counsel-reviewed disclosures prior to launch.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-white">
                    1. Prototype Scope
                  </h2>
                  <p className="mt-2.5">
                    This website is an experience-design prototype. Sample stories, simulated
                    conversations, and app store buttons are illustrative placeholders.
                  </p>
                </section>
                <section className="rounded-2xl border border-white/[0.08] bg-[#111017] p-6">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-white">
                    2. Publishing Rights
                  </h2>
                  <p className="mt-2.5">
                    Final terms covering accounts, story licensing, and mobile availability
                    should be reviewed by legal counsel before public release.
                  </p>
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
