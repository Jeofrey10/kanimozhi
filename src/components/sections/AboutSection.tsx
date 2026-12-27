import type { CSSProperties } from 'react';
import portrait from '../../assets/kanimozhi-portrait.webp';
import { ABOUT } from '../../data/portfolio';
import { useScrollProgress } from '../../hooks/useMotion';
import { InkText } from '../ui/InkText';

/** Words darken in reading order as the block scrolls up the screen. */
function ReadAlong({ paragraphs }: { paragraphs: string[] }) {
  const ref = useScrollProgress<HTMLDivElement>();
  const total = paragraphs.join(' ').split(' ').length;
  let index = 0;

  return (
    <div
      ref={ref}
      className="mt-8 max-w-[36rem] space-y-5 text-lg sm:text-xl sm:leading-relaxed"
    >
      {paragraphs.map((text) => (
        <p key={text}>
          {text.split(' ').map((word, i) => (
            <span
              key={i}
              className="read-word"
              style={{ '--at': (index++ / total).toFixed(3) } as CSSProperties}
            >
              {word}{' '}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

export function AboutSection() {
  const portraitRef = useScrollProgress<HTMLDivElement>();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden bg-studio"
    >
      <div className="wrap grid lg:grid-cols-12 lg:gap-x-8">
        <div className="pt-20 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-center lg:py-32">
          <h2 id="about-heading" className="section-title">
            <InkText text={ABOUT.heading} />
          </h2>
          <ReadAlong paragraphs={ABOUT.paragraphs} />
        </div>
        <div
          ref={portraitRef}
          className="mx-auto mt-6 w-full max-w-[42rem] self-end overflow-hidden lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-16"
        >
          <img
            src={portrait}
            width={935}
            height={1024}
            loading="lazy"
            decoding="async"
            alt="Portrait photograph of Kanimozhi in a black blazer"
            className="portrait-blend portrait-move w-full"
          />
        </div>
      </div>
    </section>
  );
}
