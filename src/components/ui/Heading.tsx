import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';

/** Section heading whose words slam up from behind a hard edge. */
export function Heading({ id, children }: { id: string; children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from('.word > span', {
          yPercent: 115,
          fontStretch: '125%',
          duration: 1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 88%' },
        });
      });
    },
    { scope: ref },
  );

  return (
    <h2 ref={ref} id={id} className="section-title">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((word, i) => (
          <span key={i} className="word">
            <span>{word}</span>
          </span>
        ))}
      </span>
    </h2>
  );
}
