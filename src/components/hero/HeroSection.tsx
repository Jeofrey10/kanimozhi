import type { CSSProperties } from 'react';
import { CONTACT, IDENTITY } from '../../data/portfolio';
import { LivingArtwork } from './LivingArtwork';
import { LivingName } from './LivingName';

const resumeRequest = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Résumé request')}`;

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="scroll-mt-(--header-h) lg:grid lg:min-h-[max(34rem,calc(100svh-var(--header-h)))] lg:grid-cols-[minmax(0,1fr)_auto]"
    >
      <div className="@container flex flex-col justify-end px-(--gutter) pb-10 pt-6 lg:pb-[clamp(2.5rem,7vh,5rem)] min-[90rem]:pl-[max(var(--gutter),calc((100vw-90rem)/2+var(--gutter)))]">
        <h1 className="-ml-[0.04em] whitespace-nowrap text-[19vw] leading-none tracking-[-0.03em] lg:text-[min(21.5cqi,12.5rem)]">
          <LivingName text={IDENTITY.firstName} />
        </h1>
        <p
          style={{ '--i': 0 } as CSSProperties}
          className="hero-after mt-4 max-w-[34rem] text-lg leading-normal sm:text-xl lg:mt-6"
        >
          {IDENTITY.intro}
        </p>
        <div
          style={{ '--i': 1 } as CSSProperties}
          className="hero-after mt-7 flex flex-wrap gap-3 lg:mt-9"
        >
          <a
            href="#work"
            className="button border-aubergine bg-aubergine text-mist hover:border-violet hover:bg-violet"
          >
            See my work
          </a>
          {CONTACT.resumeUrl ? (
            <a
              href={CONTACT.resumeUrl}
              download
              className="button hover:bg-aubergine hover:text-mist"
            >
              Download résumé
            </a>
          ) : (
            <a
              href={resumeRequest}
              className="button hover:bg-aubergine hover:text-mist"
            >
              Request résumé
            </a>
          )}
        </div>
      </div>

      <LivingArtwork />
    </section>
  );
}
