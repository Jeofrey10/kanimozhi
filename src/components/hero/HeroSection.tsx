import { useRef } from 'react';
import figure from '../../assets/hero-figure.webp';
import { CONTACT, IDENTITY } from '../../data/portfolio';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';
import { Backdrop } from '../scene/Backdrop';
import { COVER_PANELS, panelStyle } from './coverPanels';

const resumeRequest = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Résumé request')}`;

/**
 * The page opens as a game cover assembled from Kanimozhi's own artwork.
 * Scrolling flies the outer panels away and opens the middle one into the
 * full sunset scene, with her name standing behind her.
 */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: MOTION_OK, wide: '(min-aspect-ratio: 1/1)' },
        (context) => {
          const { motion, wide } = context.conditions as Record<
            string,
            boolean
          >;
          if (!motion) return;

          const panels = gsap.utils
            .toArray<HTMLElement>('.cover-panel')
            .filter((el) => el.offsetParent !== null);

          // Arrival: panels drop into the frame, then the title lands on them.
          gsap
            .timeline({ defaults: { ease: 'expo.out' } })
            .from('.hero-world', { '--reveal': 0, duration: 1.3 }, 0.1)
            .from(
              panels.map((p) => p.firstElementChild),
              {
                scale: 1.5,
                opacity: 0,
                duration: 1.1,
                stagger: { each: 0.09, from: 'random' },
              },
              0.25,
            )
            .from(
              '.hero-logo .letter',
              {
                scale: 2.4,
                opacity: 0,
                duration: 0.7,
                stagger: (i) => (i % IDENTITY.firstName.length) * 0.05,
                ease: 'back.out(1.4)',
              },
              0.8,
            )
            .from(
              '.hero-bar > *',
              { y: 24, opacity: 0, stagger: 0.1, duration: 0.9 },
              1.3,
            );

          // Dive: scrubbed to the scroll while the stage is held in place.
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: ref.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          panels.forEach((panel) => {
            const fromCentre = (axis: 'x' | 'y') => () => {
              const box = panel.getBoundingClientRect();
              return axis === 'x'
                ? (box.left + box.width / 2 - innerWidth / 2) * 1.5
                : (box.top + box.height / 2 - innerHeight / 2) * 1.2;
            };
            tl.to(
              panel,
              {
                x: fromCentre('x'),
                y: fromCentre('y'),
                rotation: gsap.utils.random(-14, 14),
                duration: 0.5,
                ease: 'power1.in',
              },
              0,
            );
          });

          tl.to('.hero-bar', { autoAlpha: 0, y: 40, duration: 0.15 }, 0)
            .to(
              '.hero-logo',
              { scale: 1.5, autoAlpha: 0, duration: 0.28, ease: 'power1.in' },
              0.04,
            )
            .to(
              '.hero-world',
              { '--open': 1, duration: 0.55, ease: 'power2.inOut' },
              0.04,
            )
            .fromTo(
              '[data-layer="sky"]',
              { scale: 1.25 },
              { scale: 1.02, duration: 1 },
              0,
            )
            .fromTo(
              '[data-layer="city"]',
              { yPercent: 22, scale: 1.15 },
              { yPercent: 0, scale: 1, duration: 1 },
              0,
            )
            .fromTo(
              '[data-layer="palm-left"]',
              { xPercent: -60 },
              { xPercent: 0, duration: 0.75, ease: 'power1.out' },
              0.2,
            )
            .fromTo(
              '[data-layer="palm-right"]',
              { xPercent: 60 },
              { xPercent: 0, duration: 0.75, ease: 'power1.out' },
              0.2,
            )
            .fromTo(
              '.hero-behind',
              { yPercent: 70, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power2.out' },
              0.38,
            )
            .fromTo(
              '.hero-figure',
              { '--at': 0 },
              { '--at': 1, duration: 0.6, ease: 'power1.inOut' },
              0.04,
            )
            .fromTo(
              '.hero-intro',
              { y: 60, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.25, ease: 'power2.out' },
              0.62,
            )
            .to({}, { duration: 0.1 });

          // As the next card slides over, the scene sinks back and dims.
          gsap.to('.hero-dim', {
            opacity: 0.75,
            ease: 'none',
            scrollTrigger: {
              // Outside this component's scope, so looked up directly.
              trigger: document.getElementById('about'),
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          });

          if (!wide || !matchMedia('(hover: hover)').matches) return;

          // Pointer depth, on wrappers the scroll timeline does not touch.
          const movers = [
            { el: '.figure-depth', by: 16 },
            { el: '.behind-depth', by: -14 },
            { el: '.cover', by: -7 },
          ].map(({ el, by }) => ({
            by,
            x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
            y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
          }));
          const onMove = (e: PointerEvent) => {
            const x = (e.clientX / innerWidth) * 2 - 1;
            const y = (e.clientY / innerHeight) * 2 - 1;
            movers.forEach((m) => {
              m.x(x * m.by);
              m.y(y * m.by * 0.5);
            });
          };
          window.addEventListener('pointermove', onMove, { passive: true });
          return () => window.removeEventListener('pointermove', onMove);
        },
      );
    },
    { scope: ref },
  );

  const letters = Array.from(IDENTITY.firstName.toUpperCase());

  return (
    <section ref={ref} id="home" aria-label="Introduction" className="hero">
      <div className="hero-stage">
        <div className="cover" aria-hidden="true">
          {COVER_PANELS.map((panel) => (
            <div key={panel.id} className="contents">
              {(['wide', 'tall'] as const).map(
                (shape) =>
                  panel[shape].length > 0 && (
                    <div
                      key={shape}
                      className={`cover-panel ${shape}`}
                      style={panelStyle(panel[shape])}
                    >
                      <div className={`size-full ${panel.className ?? ''}`}>
                        <img
                          src={panel.image}
                          alt=""
                          className="size-full object-cover"
                        />
                      </div>
                    </div>
                  ),
              )}
            </div>
          ))}
        </div>

        <div className="hero-world">
          <Backdrop eager />
          <div className="behind-depth">
            <p className="hero-behind" aria-hidden="true">
              {IDENTITY.firstName}
            </p>
          </div>
          <div className="figure-depth">
            <img
              src={figure}
              width={768}
              height={1024}
              fetchPriority="high"
              alt="Illustrated portrait of Kanimozhi holding a laptop in front of a sunset city bay"
              className="hero-figure"
            />
          </div>
          <div className="hero-shade" />
          <p className="hero-intro">{IDENTITY.intro}</p>
          <div className="hero-dim" />
        </div>

        <h1 className="hero-logo">
          <span className="sr-only">{IDENTITY.name}</span>
          {/* Outline first, fill on top, so no outline covers a neighbour. */}
          {['title-edge', 'title-face'].map((layer) => (
            <span key={layer} className={layer} aria-hidden="true">
              {letters.map((letter, i) => (
                <span key={i} className="letter">
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-bar">
          <p>
            <strong>Computer science engineering student</strong>
            <br />
            Madurai, India
          </p>
          <a href="#work" className="button primary">
            See my work
          </a>
          {CONTACT.resumeUrl ? (
            <a href={CONTACT.resumeUrl} download className="button">
              Download résumé
            </a>
          ) : (
            <a href={resumeRequest} className="button">
              Request résumé
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
