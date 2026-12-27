import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CertificationItem } from '../../types/portfolio';

interface CertificateLightboxProps {
  certificates: CertificationItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

const iconButton =
  'inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-pink hover:text-night focus-visible:outline-offset-0';

export function CertificateLightbox({
  certificates,
  activeIndex,
  onClose,
  onSelect,
}: CertificateLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = activeIndex !== null;
  const total = certificates.length;

  // A native modal dialog supplies the focus trap, Escape key and focus return.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (by: number) => {
    if (activeIndex !== null) onSelect((activeIndex + by + total) % total);
  };

  const cert = activeIndex === null ? null : certificates[activeIndex];

  return (
    <dialog
      ref={ref}
      aria-labelledby="certificate-viewer-title"
      className="viewer"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      {cert && (
        <div>
          <div className="flex items-center justify-between gap-4 py-2 pl-5 pr-2 sm:pl-6">
            <h3
              id="certificate-viewer-title"
              aria-live="polite"
              className="text-2xl font-extrabold uppercase [font-stretch:75%]"
            >
              {cert.title}
            </h3>
            <div className="flex shrink-0">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous certificate"
                className={iconButton}
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next certificate"
                className={iconButton}
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className={iconButton}
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <img
            key={cert.id}
            src={cert.image}
            alt={cert.alt}
            width={1024}
            height={682}
            className="viewer-image max-h-[calc(100dvh-13rem)] w-full bg-white object-contain"
          />
          <p className="px-5 py-4 text-base sm:px-6">
            {cert.subtitle}, {cert.organization}. {cert.date}.
          </p>
        </div>
      )}
    </dialog>
  );
}
