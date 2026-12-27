import { useState } from 'react';
import type { CSSProperties } from 'react';
import { CERTIFICATIONS } from '../../data/portfolio';
import { useSeen } from '../../hooks/useMotion';
import { InkText } from '../ui/InkText';
import { CertificateLightbox } from './CertificateLightbox';

export function CertificationsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const ref = useSeen<HTMLUListElement>();

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="section overflow-hidden bg-studio"
    >
      <div className="wrap">
        <h2 id="certificates-heading" className="section-title">
          <InkText text="Certificates" />
        </h2>
        <ul
          ref={ref}
          className="deal mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-3"
        >
          {CERTIFICATIONS.map((cert, index) => (
            <li
              key={cert.id}
              style={{ '--i': index } as CSSProperties}
              className="deal-card group relative"
            >
              <img
                src={cert.image}
                alt=""
                width={1024}
                height={682}
                loading="lazy"
                decoding="async"
                className="deal-image aspect-[3/2] w-full bg-white object-contain"
              />
              <h3 className="mt-6 text-[1.875rem]">{cert.title}</h3>
              <p className="mt-3">{cert.recognition}</p>
              <p className="mt-3 text-base">{cert.organization}</p>
              <p className="text-base">
                {cert.location ? `${cert.location}, ` : ''}
                {cert.date}
              </p>
              {/* The button's ::after covers the card, so the image opens it too. */}
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="text-link mt-3 py-2 text-base after:absolute after:inset-0 group-hover:decoration-2"
              >
                View certificate
                <span className="sr-only">: {cert.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <CertificateLightbox
        certificates={CERTIFICATIONS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={setActiveIndex}
      />
    </section>
  );
}
