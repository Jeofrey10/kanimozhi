import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Expand,
  MapPin,
} from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolio';
import type { CertificationItem } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { CertificateLightbox } from './CertificateLightbox';

function CertificateMeta({
  cert,
  onInspect,
}: {
  cert: CertificationItem;
  onInspect: () => void;
}) {
  return (
    <div className="flex flex-col justify-between space-y-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/12 pb-3">
          <span className="font-condensed text-xs tracking-[0.24em] text-gold">
            ARCHIVE // {cert.index}
          </span>
          <span className="text-[10px] tracking-[0.22em] uppercase text-miami font-condensed">
            {cert.subtitle}
          </span>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-cream">
          {cert.title}
        </h3>

        <p className="font-editorial italic text-base sm:text-lg text-peach flex items-start gap-2">
          <Building2
            className="mt-1 h-4 w-4 shrink-0 text-coral"
            aria-hidden="true"
          />
          <span>{cert.organization}</span>
        </p>

        <p className="text-sm sm:text-base leading-relaxed text-cream/85">
          {cert.recognition}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4">
        <div className="flex flex-wrap items-center gap-4 text-xs tracking-[0.14em] uppercase text-cream/70">
          {cert.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-miami" aria-hidden="true" />
              {cert.location}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-gold">
            <Calendar className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
            {cert.date}
          </span>
        </div>

        <button
          type="button"
          onClick={onInspect}
          className="group/btn inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-cream transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span>Inspect Certificate</span>
          <ArrowUpRight className="h-4 w-4 text-coral transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-gold" />
        </button>
      </div>
    </div>
  );
}

function CertificateImageFrame({
  cert,
  onInspect,
}: {
  cert: CertificationItem;
  onInspect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Open full view for ${cert.title} — ${cert.subtitle}`}
      className="group relative block w-full overflow-hidden border border-peach/35 bg-[#F2EFE9] p-2.5 sm:p-3.5 text-left shadow-[0_24px_70px_rgba(0,0,0,0.42)] transition-colors duration-300 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#ECE9E3]">
        <img
          src={cert.image}
          alt={cert.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
      </div>

      <span className="mt-2.5 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-ink/70 font-condensed">
        <span>AUTHENTIC DOCUMENT // {cert.index}</span>
        <span className="inline-flex items-center gap-1.5 text-palm font-semibold transition-colors group-hover:text-coral">
          <Expand className="h-3 w-3" aria-hidden="true" />
          CLICK TO ENLARGE
        </span>
      </span>
    </button>
  );
}

export function CertificationsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [first, second, third] = CERTIFICATIONS;

  return (
    <section
      id="certifications"
      aria-label="The Recognition Archive"
      className="section-spacing relative bg-[radial-gradient(ellipse_at_75%_65%,rgba(255,174,98,0.12)_0%,rgba(56,43,69,0.34)_44%,#241426_82%)] text-cream"
    >
      <div aria-hidden="true" className="sunset-divider absolute inset-x-0 top-0" />

      <div className="editorial-container">
        <SectionHeader
          kicker="SECTION 07 // CERTIFICATES"
          title="THE RECOGNITION ARCHIVE."
          description="A collection of milestones, recognitions and experiences that shaped my journey."
        />

        {/* Desktop: Asymmetric Editorial Spread + 2-Column Asymmetric Row
            Tablet: Clean 2-Column Gallery
            Mobile: Single-Column Stack */}
        <div className="space-y-16 lg:space-y-20">
          {/* CERTIFICATE 01 — Featured Editorial Feature */}
          <Reveal>
            <article className="grid items-center gap-8 border-t border-white/15 pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <CertificateImageFrame
                  cert={first}
                  onInspect={() => setActiveIndex(0)}
                />
              </div>
              <div className="lg:col-span-5">
                <CertificateMeta
                  cert={first}
                  onInspect={() => setActiveIndex(0)}
                />
              </div>
            </article>
          </Reveal>

          {/* CERTIFICATES 02 & 03 — Tablet 2-Col / Desktop Asymmetric 7-5 */}
          <div className="grid gap-12 border-t border-white/15 pt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            <Reveal delayMs={80} className="lg:col-span-7">
              <article className="space-y-6">
                <CertificateImageFrame
                  cert={second}
                  onInspect={() => setActiveIndex(1)}
                />
                <CertificateMeta
                  cert={second}
                  onInspect={() => setActiveIndex(1)}
                />
              </article>
            </Reveal>

            <Reveal delayMs={150} className="lg:col-span-5 lg:pt-10">
              <article className="space-y-6">
                <CertificateImageFrame
                  cert={third}
                  onInspect={() => setActiveIndex(2)}
                />
                <CertificateMeta
                  cert={third}
                  onInspect={() => setActiveIndex(2)}
                />
              </article>
            </Reveal>
          </div>
        </div>
      </div>

      <CertificateLightbox
        certificates={CERTIFICATIONS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={(idx) => setActiveIndex(idx)}
      />
    </section>
  );
}
