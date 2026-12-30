import { useEffect, useState } from 'react';
import { X, ArrowRight, RotateCcw, Smartphone, ExternalLink } from 'lucide-react';
import { APP_CONFIG, getStoreDeepLink } from '../../config/appLinks';
import { useDemoProgress } from '../../hooks/useDemoProgress';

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

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0F0F14] p-7 shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F0B26A]">
              <Smartphone className="h-3.5 w-3.5" />
              {APP_CONFIG.appName} Mobile
            </p>
            <h3
              id="app-modal-title"
              className="font-display mt-1 text-2xl font-bold text-white"
            >
              Continue your story
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close app download dialog"
            className="cursor-pointer rounded-full p-1.5 text-[#8E8E98] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {savedSession && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#16161D] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F0B26A]">
                    Saved Preview
                  </p>
                  <p className="font-display mt-0.5 text-base font-bold text-white">
                    {savedSession.storyTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#8E8E98]">
                    With {savedSession.characterName} · {savedSession.turnIndex} replies
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => persistSession(null)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[#8E8E98] hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear
                </button>
              </div>
            </div>
          )}

          <p className="text-sm leading-relaxed text-[#9A9AA6]">
            {contextNote ??
              'Discover full-length story worlds and keep talking with every character inside the Convico mobile application.'}
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {storeEntries.map((store) => (
              <button
                key={store.id}
                type="button"
                onClick={() => setSelectedStore(store.id)}
                className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${selectedStore === store.id
                  ? 'border-white bg-white text-[#070709]'
                  : 'border-white/[0.12] bg-[#15151C] text-white hover:border-white/35'
                  }`}
              >
                <div>
                  <p
                    className={`text-[9px] font-semibold uppercase tracking-[0.12em] ${selectedStore === store.id ? 'text-black/60' : 'text-[#8E8E98]'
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
            <div className="rounded-2xl border border-white/[0.1] bg-[#070709] p-4 text-xs text-white">
              <div className="flex items-center gap-1.5 font-medium text-[#F0B26A]">
                <ExternalLink className="h-3.5 w-3.5" />
                {APP_CONFIG.stores[selectedStore].storeName} placeholder config
              </div>
              <p className="mt-1.5 text-[#8E8E98]">
                Update <code className="font-mono text-white">src/config/appLinks.ts</code>{' '}
                with the live store URL before launch.
              </p>
              <p className="mt-2 truncate font-mono text-[11px] text-[#7A7A86]">
                {getStoreDeepLink(selectedStore, savedSession?.storySlug)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
