import { useEffect, useState } from 'react';
import { X, ArrowRight, RotateCcw, Smartphone, ExternalLink } from 'lucide-react';
import { APP_CONFIG, getStoreDeepLink } from '../../config/appConfig';
import { useDemoProgress } from '../../features/story-preview/hooks/useDemoProgress';
import { CONVICO_LOGOS } from '../common/ConvicoLogo';
import Modal from '../common/Modal';

interface AppDownloadModalProps {
  open: boolean;
  onClose: () => void;
  contextNote?: string;
}

export default function AppDownloadModal({
  open,
  onClose,
  contextNote,
}: AppDownloadModalProps) {
  const { savedSession, persistSession } = useDemoProgress();
  const [selectedStore, setSelectedStore] = useState<'android' | 'ios' | null>(null);

  useEffect(() => {
    if (!open) {
      setSelectedStore(null);
    }
  }, [open]);

  const storeEntries = [APP_CONFIG.stores.android, APP_CONFIG.stores.ios];

  return (
    <Modal open={open} onClose={onClose} ariaLabelledBy="app-modal-title">
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.12] bg-[#111017] p-7 shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3.5">
            <img
              src={CONVICO_LOGOS.square}
              alt="Convico app icon"
              className="h-11 w-11 shrink-0 rounded-xl object-cover ring-1 ring-white/[0.14] shadow-[0_8px_24px_rgba(139,95,214,0.28)]"
            />
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C3A2F7]">
                <Smartphone className="h-3.5 w-3.5" />
                {APP_CONFIG.appName} Mobile
              </p>
              <h3
                id="app-modal-title"
                className="font-display mt-0.5 text-2xl font-medium tracking-[-0.015em] text-white"
              >
                Continue your story
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close app download dialog"
            className="cursor-pointer rounded-full p-1.5 text-white/55 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {savedSession && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#16141F] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C3A2F7]">
                    Saved Preview
                  </p>
                  <p className="font-display mt-0.5 text-base font-medium text-white">
                    {savedSession.storyTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-white/55">
                    With {savedSession.characterName} · {savedSession.turnIndex} replies
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => persistSession(null)}
                  className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-white/55 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear
                </button>
              </div>
            </div>
          )}

          <p className="text-sm leading-relaxed text-white/65">
            {contextNote ??
              'Discover full-length story worlds and keep talking with every character inside the Convico mobile application.'}
          </p>

          <div className="grid gap-2 sm:grid-cols-2">
            {storeEntries.map((store) =>
              store.isPlaceholder ? (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => setSelectedStore(store.id)}
                  className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/[0.12] bg-white/[0.03] px-4 py-3 text-left text-white/75 transition-all hover:border-white/25"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
                      {store.subtitle}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">{store.storeName}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </button>
              ) : (
                <a
                  key={store.id}
                  href={getStoreDeepLink(store.id, savedSession?.storySlug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white bg-white px-4 py-3 text-left text-[#09080C] transition-all hover:bg-[#F3EEFC]"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/60">
                      {store.subtitle}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">{store.storeName}</p>
                  </div>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ),
            )}
          </div>

          {selectedStore === 'ios' && (
            <div className="rounded-2xl border border-white/[0.1] bg-[#09080C] p-4 text-xs text-white/70">
              Convico is currently available on Android via Google Play. The iOS App Store release is coming soon.
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
