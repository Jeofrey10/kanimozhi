import { useRef } from 'react';
import { SKILL_GROUPS } from '../../data/portfolio';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';
import { Heading } from '../ui/Heading';

export function SkillsSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('.skill-row').forEach((row, i) => {
          // Rows drive in from opposite sides and brake into place.
          gsap.from(row.querySelectorAll('li'), {
            x: () => (i % 2 ? -1 : 1) * innerWidth * 0.55,
            stagger: { each: 0.04, from: i % 2 ? 'end' : 'start' },
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 100%',
              end: 'top 62%',
              scrub: 0.5,
            },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-heading"
      className="section overflow-hidden pt-0!"
    >
      <div className="wrap">
        <Heading id="skills-heading">What I work with</Heading>
        <div className="skill-rows">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="skill-row">
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
