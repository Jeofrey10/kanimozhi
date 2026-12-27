import { useRef, useState } from 'react';
import { CONTACT, IDENTITY, NAV_ITEMS } from '../../data/portfolio';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';
import { Backdrop } from '../scene/Backdrop';

/**
 * The page ends where the hero dive arrived: the bay at sunset. Kanimozhi's
 * name stands on the waterline, and the water answers with it in Tamil.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: 'none', duration: 1 },
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 85%',
              end: 'bottom bottom+=48',
              scrub: 0.5,
            },
          })
          .fromTo(
            '[data-layer="sky"]',
            { yPercent: -12, scale: 1.25 },
            { yPercent: 0, scale: 1.02 },
            0,
          )
          .fromTo('[data-layer="city"]', { yPercent: 45 }, { yPercent: 0 }, 0)
          .fromTo(
            '[data-layer="palm-left"]',
            { xPercent: -45, rotation: -8 },
            { xPercent: 0, rotation: 0 },
            0,
          )
          .fromTo(
            '[data-layer="palm-right"]',
            { xPercent: 45, rotation: 8 },
            { xPercent: 0, rotation: 0 },
            0,
          )
          .fromTo(
            '.sign-name span',
            { yPercent: 110 },
            { yPercent: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out' },
            0.25,
          )
          .fromTo(
            '.sign-echo',
            { opacity: 0, yPercent: -35 },
            { opacity: 1, yPercent: 0, duration: 0.4 },
            0.6,
          );

        gsap.from('.footer-pitch > *', {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.footer-pitch', start: 'top 85%' },
        });
      });
    },
    { scope: ref },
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
    <footer
      ref={ref}
      id="contact"
      aria-labelledby="contact-heading"
      className="footer"
    >
      <Backdrop />

      <div className="footer-pitch wrap">
        <h2 id="contact-heading">Let’s create something</h2>
        <a href={`mailto:${CONTACT.email}`} className="footer-email">
          {CONTACT.email}
        </a>
        <div className="footer-actions">
          <button
            type="button"
            onClick={copyEmail}
            className="button primary min-w-34"
          >
            <span aria-live="polite">
              {copyState === 'copied'
                ? 'Email copied'
                : copyState === 'failed'
                  ? 'Couldn’t copy'
                  : 'Copy email'}
            </span>
          </button>
          <a href={CONTACT.phoneHref} className="button">
            {CONTACT.phoneDisplay}
          </a>
          {CONTACT.instagramUrl && (
            <a href={CONTACT.instagramUrl} className="button">
              Instagram
            </a>
          )}
        </div>
      </div>

      <div className="sign" aria-hidden="true">
        <p className="sign-name">
          {Array.from(IDENTITY.firstName).map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </p>
        <p className="sign-echo" lang="ta">
          {IDENTITY.tamilName}
        </p>
      </div>

      <div className="footer-base">
        <div className="wrap">
          <p>© 2026 {IDENTITY.name}. Made in Madurai, India.</p>
          <nav aria-label="Footer">
            <ul>
              {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#home">Back to top</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
