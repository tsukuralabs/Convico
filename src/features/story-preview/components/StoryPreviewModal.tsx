import { X } from 'lucide-react';
import Modal from '../../../components/common/Modal';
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
  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel="Interactive Story Preview"
      backdropClassName="bg-black/82 backdrop-blur-md"
      containerClassName="p-3 sm:p-6"
      lockScroll
    >
      <div className="relative z-10 max-h-[94vh] w-full max-w-[1280px] overflow-y-auto rounded-[28px] border border-white/15 bg-[#09080C] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close interactive preview"
          className="absolute right-4 top-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-[#B892F2] hover:bg-black/80"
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
      </div>
    </Modal>
  );
}
