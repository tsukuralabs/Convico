import { useEffect, useState } from 'react';
import { X, ArrowRight, RotateCcw, Smartphone, ExternalLink } from 'lucide-react';
import { APP_CONFIG, getStoreDeepLink } from '../../config/appLinks';
import { useDemoProgress } from '../../hooks/useDemoProgress';
import { CONVICO_LOGOS } from './ConvicoLogo';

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
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const storeEntries = [APP_CONFIG.stores.android, APP_CONFIG.stores.ios];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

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
            {storeEntries.map((store) => (
              <button
                key={store.id}
                type="button"
                onClick={() => setSelectedStore(store.id)}
                className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${selectedStore === store.id
                  ? 'border-white bg-white text-[#09080C]'
                  : 'border-white/[0.12] bg-white/[0.03] text-white hover:border-[#B892F2]/50'
                  }`}
              >
                <div>
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${selectedStore === store.id ? 'text-black/60' : 'text-white/50'
                      }`}
                  >
                    {store.isPlaceholder ? 'Placeholder' : store.subtitle}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">{store.storeName}</p>
                </div>
                <ArrowRight className="h-4 w-4" />
              </button>
            ))}
          </div>

          {selectedStore && (
            <div className="rounded-2xl border border-white/[0.1] bg-[#09080C] p-4 text-xs text-white">
              <div className="flex items-center gap-2 font-medium text-[#C3A2F7]">
                <ExternalLink className="h-3.5 w-3.5" />
                {APP_CONFIG.stores[selectedStore].storeName} placeholder config
              </div>
              <p className="mt-1.5 text-white/55">
                Update <code className="font-mono text-white">src/config/appLinks.ts</code>{' '}
                with the live store URL before launch.
              </p>
              <p className="mt-2 truncate font-mono text-[11px] text-white/45">
                {getStoreDeepLink(selectedStore, savedSession?.storySlug)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
