import { useRef, useState } from 'react';
import { CERTIFICATIONS } from '../../data/portfolio';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';
import { Heading } from '../ui/Heading';
import { CertificateLightbox } from './CertificateLightbox';

export function CertificationsSection() {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap
        .matchMedia()
        .add({ motion: MOTION_OK, wide: '(min-width: 48rem)' }, (context) => {
          const { motion, wide } = context.conditions as Record<
            string,
            boolean
          >;
          if (!motion) return;
          // Dealt from one stack: each card starts on top of the middle one.
          gsap.from('.cert', {
            xPercent: (i) => (wide ? (1 - i) * 105 : 0),
            y: 160,
            rotation: (i) => (i - 1) * 12 + 4,
            opacity: 0,
            duration: 1.3,
            stagger: 0.1,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: '.certs', start: 'top 85%' },
          });
        });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="certificates"
      aria-labelledby="certificates-heading"
      className="section overflow-hidden pt-0!"
    >
      <div className="wrap">
        <Heading id="certificates-heading">Certificates</Heading>
        <ul className="certs">
          {CERTIFICATIONS.map((cert, index) => (
            <li key={cert.id} className="cert">
              <img
                src={cert.image}
                alt=""
                width={1024}
                height={682}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{cert.title}</h3>
                <p>{cert.recognition}</p>
                <p className="cert-meta">
                  {cert.organization}
                  <br />
                  {cert.location ? `${cert.location}, ` : ''}
                  {cert.date}
                </p>
                {/* The button's ::after covers the card, so the image opens it too. */}
                <button type="button" onClick={() => setActiveIndex(index)}>
                  View certificate
                  <span className="sr-only">: {cert.title}</span>
                </button>
              </div>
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
