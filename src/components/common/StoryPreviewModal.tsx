import { useEffect } from 'react';
import { X } from 'lucide-react';
import StoryPreviewSection from '../home/StoryPreviewSection';

interface StoryPreviewModalProps {
  open: boolean;
  onClose: () => void;
  selectedStoryId: string;
  onSelectStoryId: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

/**
 * Full-bleed dark interactive preview overlay triggered by Hero "Watch Trailer / Try a Story"
 * and Navbar "Inside Convico", keeping the landing page layout pure and exact to the reference.
 */
export default function StoryPreviewModal({
  open,
  onClose,
  selectedStoryId,
  onSelectStoryId,
  onOpenAppModal,
}: StoryPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Story Preview"
    >
      <div
        className="absolute inset-0 bg-black/82 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[94vh] w-full max-w-[1280px] overflow-y-auto rounded-[28px] border border-white/15 bg-[#09080C] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close interactive preview"
          className="absolute right-4 top-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-[#B892F2] hover:bg-black/80"
        >
          <X className="h-4 w-4" />
        </button>

        <StoryPreviewSection
          selectedStoryId={selectedStoryId}
          onSelectStoryId={onSelectStoryId}
          onOpenAppModal={(note) => {
            onClose();
            onOpenAppModal(note);
          }}
        />
      </div>
    </div>
  );
}
