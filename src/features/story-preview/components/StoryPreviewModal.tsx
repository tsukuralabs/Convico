import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useEscapeKey } from '../../../hooks/useEscapeKey';
import StoryPreviewStage from './StoryPreviewStage';

interface StoryPreviewModalProps {
  open: boolean;
  onClose: () => void;
  selectedStoryId: string;
  onSelectStoryId: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

/**
 * Full-bleed dark interactive preview overlay triggered by story preview buttons.
 */
export default function StoryPreviewModal({
  open,
  onClose,
  selectedStoryId,
  onSelectStoryId,
  onOpenAppModal,
}: StoryPreviewModalProps) {
  useEscapeKey(open, onClose);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="story-preview-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Story Preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-[#05040A]/50 backdrop-blur-lg"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative z-10 max-h-[88vh] w-full max-w-[1060px] overflow-y-auto rounded-[28px] border border-white/22 bg-[#0C0A16]/25 shadow-[0_36px_120px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close interactive preview"
              className="absolute right-4 top-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white backdrop-blur-md transition-colors hover:border-[#C3A2F7] hover:bg-white/[0.18]"
            >
              <X className="h-4 w-4" />
            </button>

            <StoryPreviewStage
              selectedStoryId={selectedStoryId}
              onSelectStoryId={onSelectStoryId}
              onOpenAppModal={(note) => {
                onClose();
                onOpenAppModal(note);
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
