import { FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { PORTFOLIO_IDENTITY } from '../../data/portfolio';
import { GlassButton, GlassPanel } from '../ui/Glass';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="glass-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <GlassPanel
        className="relative w-full max-w-md p-6 sm:p-8 text-cream"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume status modal"
          className="glass-button absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center text-cream/85 hover:text-cream"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center border border-coral/40 bg-plum/60 text-coral">
          <FileText className="h-5 w-5" />
        </div>

        <p className="editorial-kicker mb-2">KANIMOZHI M // RESUME PLACEHOLDER</p>
        <h3
          id="resume-modal-title"
          className="font-display text-3xl tracking-wide text-cream"
        >
          RESUME FILE PENDING
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-cream/80">
          {PORTFOLIO_IDENTITY.resumePlaceholderNote} No resume file has been
          uploaded yet. Once the official PDF is provided, this action will
          trigger a direct download.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center justify-center bg-coral px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-plum transition-colors hover:bg-peach"
          >
            Request via Email
          </a>
          <GlassButton
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase"
          >
            Close
          </GlassButton>
        </div>
      </GlassPanel>
    </div>
  );
}
