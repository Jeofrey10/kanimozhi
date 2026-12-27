import { useRef } from 'react';
import portrait from '../../assets/portrait-cutout.webp';
import { ABOUT, EDUCATION } from '../../data/portfolio';
import { gsap, MOTION_OK, useGSAP } from '../../lib/motion';
import { Heading } from '../ui/Heading';

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '.story',
          { '--read': '0%' },
          {
            '--read': '130%',
            ease: 'none',
            scrollTrigger: {
              trigger: '.story',
              start: 'top 85%',
              end: 'bottom 62%',
              scrub: true,
            },
          },
        );
        gsap.from('.portrait-card', {
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.portrait-card', start: 'top 80%' },
        });
        gsap.fromTo(
          '.portrait-card img',
          { yPercent: 14 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portrait-card',
              start: 'top bottom',
              end: 'bottom 80%',
              scrub: true,
            },
          },
        );
        gsap.from('.study', {
          x: 80,
          opacity: 0,
          stagger: 0.12,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.study', start: 'top 90%' },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-heading"
      className="about"
    >
      <div className="wrap about-grid">
        <div className="portrait-card">
          <img
            src={portrait}
            width={935}
            height={1024}
            loading="lazy"
            decoding="async"
            alt="Portrait photograph of Kanimozhi in a black blazer"
          />
        </div>
        <div>
          <Heading id="about-heading">{ABOUT.heading}</Heading>
          <div className="story">
            {ABOUT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <h3 className="sr-only">Education</h3>
          <ul className="studies">
            {EDUCATION.map((item) => (
              <li key={item.id} className="study">
                <h4>{item.degree}</h4>
                <p>{item.institution}</p>
                <p className="text-pink">{item.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
