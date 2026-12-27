import type { CSSProperties } from 'react';
import { EDUCATION } from '../../data/portfolio';
import { useSeen } from '../../hooks/useMotion';
import { InkText } from '../ui/InkText';

export function EducationSection() {
  const ref = useSeen<HTMLUListElement>();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section"
    >
      <div className="wrap grid gap-x-8 gap-y-5 md:grid-cols-12 md:gap-y-10">
        <h2
          id="education-heading"
          className="text-[clamp(2rem,3.4vw,3rem)] md:col-span-3"
        >
          <InkText text="Education" />
        </h2>
        <ul
          ref={ref}
          className="ruled grid gap-x-8 gap-y-5 md:col-span-9 md:grid-cols-2"
        >
          {EDUCATION.map((item, i) => (
            <li key={item.id} style={{ '--i': i } as CSSProperties}>
              <div aria-hidden="true" className="rule h-px bg-aubergine/40" />
              <div className="entry pt-3 md:pt-5">
                <h3 className="text-xl md:text-[1.625rem] font-normal leading-tight">
                  {item.degree}
                </h3>
                <p className="mt-1 md:mt-3">{item.institution}</p>
                <p className="text-violet">{item.status}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
