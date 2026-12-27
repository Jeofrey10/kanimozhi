import { useState } from 'react';
import type { CSSProperties } from 'react';
import { CONTACT, IDENTITY } from '../../data/portfolio';
import { useScrollProgress, useSeen } from '../../hooks/useMotion';
import { InkText } from '../ui/InkText';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export function ContactSection() {
  const signedRef = useSeen<HTMLDivElement>();
  const footerRef = useScrollProgress<HTMLElement>();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    window.setTimeout(() => setCopyState('idle'), 2500);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="overflow-hidden bg-aubergine pt-[clamp(5rem,10vw,9.5rem)] text-mist"
    >
      <div ref={signedRef} className="signed wrap">
        <h2 id="contact-heading" className="section-title">
          <InkText text="Let’s create something." />
        </h2>
        <p style={order(0)} className="sign-item mt-6 text-lg sm:text-xl">
          Have a project or an opportunity? Write to me or call.
        </p>

        <div
          style={order(1)}
          className="sign-item mt-12 flex flex-wrap items-center gap-x-8 gap-y-5"
        >
          <a
            href={`mailto:${CONTACT.email}`}
            className="underline-draw font-display text-[clamp(1.5rem,4vw,3.25rem)] font-light leading-snug text-coral"
          >
            {CONTACT.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="button min-w-36 hover:bg-mist hover:text-aubergine"
          >
            <span aria-live="polite">
              {copyState === 'copied'
                ? 'Email copied'
                : copyState === 'failed'
                  ? 'Couldn’t copy'
                  : 'Copy email'}
            </span>
          </button>
        </div>

        <p
          style={order(2)}
          className="sign-item mt-6 flex flex-wrap gap-x-10 gap-y-4 text-xl"
        >
          <a href={CONTACT.phoneHref} className="text-link">
            {CONTACT.phoneDisplay}
          </a>
          {CONTACT.instagramUrl && (
            <a href={CONTACT.instagramUrl} className="text-link">
              Instagram
            </a>
          )}
        </p>
      </div>

      <footer ref={footerRef} className="wrap pb-8 pt-24 md:pt-32">
        <p
          lang="ta"
          aria-label={`${IDENTITY.firstName}, in Tamil`}
          role="img"
          className="tamil-name whitespace-nowrap font-display text-[min(16.4vw,15.2rem)] font-light leading-[1.35]"
        >
          {IDENTITY.tamilName}
        </p>
        <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-2 text-base text-mist/75">
          <p>© 2026 {IDENTITY.name}. Made in Madurai, India.</p>
          <a href="#home" className="text-link">
            Back to top
          </a>
        </div>
      </footer>
    </section>
  );
}
