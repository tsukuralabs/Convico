import { useEffect, type ReactNode } from 'react';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  backdropClassName?: string;
  containerClassName?: string;
  lockScroll?: boolean;
  children: ReactNode;
}

/**
 * Shared accessible modal backdrop shell handling Escape dismissal,
 * backdrop click closing, and optional body scroll locking.
 */
export default function Modal({
  open,
  onClose,
  ariaLabel,
  ariaLabelledBy,
  backdropClassName = 'bg-black/80 backdrop-blur-sm',
  containerClassName = 'p-4',
  lockScroll = false,
  children,
}: ModalProps) {
  useEscapeKey(open, onClose);

  useEffect(() => {
    if (!open || !lockScroll) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open, lockScroll]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center ${containerClassName}`}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      <div
        className={`absolute inset-0 ${backdropClassName}`}
        onClick={onClose}
      />
      {children}
    </div>
  );
}
