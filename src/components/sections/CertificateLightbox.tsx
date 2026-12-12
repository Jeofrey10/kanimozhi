import { useEffect } from 'react';
import {
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import type { CertificationItem } from '../../types/portfolio';
import { GlassPanel } from '../ui/Glass';

interface CertificateLightboxProps {
  certificates: CertificationItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function CertificateLightbox({
  certificates,
  activeIndex,
  onClose,
  onSelect,
}: CertificateLightboxProps) {
  const isOpen = activeIndex !== null && certificates[activeIndex] !== undefined;
  const total = certificates.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, activeIndex, total, onClose, onSelect]);

  if (!isOpen || activeIndex === null) return null;

  const cert = certificates[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-lightbox-title"
      className="glass-overlay fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <GlassPanel
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 bg-plum/90 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-condensed text-xs tracking-[0.24em] text-gold">
              CERTIFICATE {cert.index} / 0{total}
            </span>
            <span className="hidden sm:inline-block h-3 w-px bg-white/20" />
            <span className="hidden sm:inline-block text-xs tracking-[0.16em] uppercase text-cream/75">
              {cert.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(prevIndex)}
              aria-label="Previous certificate"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/18 bg-palm/80 text-cream transition-colors hover:border-coral hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelect(nextIndex)}
              aria-label="Next certificate"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/18 bg-palm/80 text-cream transition-colors hover:border-coral hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center border border-coral/50 bg-plum text-cream transition-colors hover:bg-coral hover:text-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Authentic Unfiltered Certificate Canvas */}
        <div className="flex-1 overflow-y-auto bg-[#ECE9E3] p-3 sm:p-6 flex items-center justify-center">
          <img
            src={cert.image}
            alt={cert.alt}
            className="max-h-[62vh] sm:max-h-[68vh] w-auto max-w-full object-contain shadow-[0_18px_50px_rgba(23,21,21,0.22)]"
          />
        </div>

        {/* Bottom Metadata Caption */}
        <div className="border-t border-white/12 bg-plum/95 px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3
                id="certificate-lightbox-title"
                className="font-display text-2xl sm:text-3xl text-cream"
              >
                {cert.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-cream/85">
                {cert.recognition}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-peach/90 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                {cert.organization}
              </span>
              {cert.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-miami" aria-hidden="true" />
                  {cert.location}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-gold">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {cert.date}
              </span>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
