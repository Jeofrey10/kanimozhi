import { useRef, useState } from 'react';
import { PROJECTS } from '../../data/portfolio';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';
import { Heading } from '../ui/Heading';

/** All four projects in one frame, like a character select: one open at a time. */
export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('.select-panel', {
          yPercent: (i) => (i % 2 ? -115 : 115),
          duration: 1.3,
          stagger: 0.09,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.select', start: 'top 78%' },
        });
        gsap.utils.toArray<HTMLElement>('.select-panel img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: '.select',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="work"
      aria-labelledby="work-heading"
      className="section"
    >
      <div className="wrap">
        <Heading id="work-heading">Selected work</Heading>
        <div className="select">
          {PROJECTS.map((project, i) => {
            const isOpen = open === i;
            return (
              <article
                key={project.id}
                className="select-panel"
                data-open={isOpen}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setOpen(i);
                }}
              >
                <img
                  src={project.image}
                  alt={isOpen ? project.alt : ''}
                  loading="lazy"
                  decoding="async"
                />
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${project.id}-details`}
                    onClick={() => setOpen(i)}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(':focus-visible')) setOpen(i);
                    }}
                  >
                    {project.title}
                  </button>
                </h3>
                <div
                  id={`${project.id}-details`}
                  className="select-details"
                  aria-hidden={!isOpen}
                >
                  <p className="select-subtitle">{project.subtitle}</p>
                  <p>
                    {project.description}
                    {project.note && ` ${project.note}`}
                  </p>
                  <dl>
                    <dt>Status</dt>
                    <dd>{project.status}</dd>
                    {project.technologies && (
                      <>
                        <dt>Stack</dt>
                        <dd>{project.technologies.join(', ')}</dd>
                      </>
                    )}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
