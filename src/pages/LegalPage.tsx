import SectionHeader from '../components/common/SectionHeader';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export default function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="border-b border-[#F5F5F7]/12 pb-8">
          <SectionHeader
            eyebrow="Prototype Template"
            title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          />
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#8E8E98]">
          {isPrivacy ? (
            <>
              <section className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
                <h2 className="font-display text-2xl font-normal text-[#F5F5F7]">
                  1. Prototype Data Handling
                </h2>
                <p className="mt-2.5">
                  Interactive story previews run strictly inside the browser and may be
                  saved locally in localStorage so progress persists in the mobile app
                  handoff modal.
                </p>
              </section>
              <section className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
                <h2 className="font-display text-2xl font-normal text-[#F5F5F7]">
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
              <section className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
                <h2 className="font-display text-2xl font-normal text-[#F5F5F7]">
                  1. Prototype Scope
                </h2>
                <p className="mt-2.5">
                  This website is an experience-design prototype. Sample stories, simulated
                  conversations, and app store buttons are illustrative placeholders.
                </p>
              </section>
              <section className="rounded-2xl border border-[#F5F5F7]/10 bg-[#0F0F14] p-6">
                <h2 className="font-display text-2xl font-normal text-[#F5F5F7]">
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
    </main>
  );
}
