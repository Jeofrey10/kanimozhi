import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import { SKILL_GROUPS } from '../../data/portfolio';
import { InkText } from '../ui/InkText';
import { Seen } from '../ui/Seen';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section pb-0!"
    >
      <div className="wrap">
        <h2 id="skills-heading" className="section-title">
          <InkText text="What I work with" />
        </h2>
        <dl className="mt-6 space-y-5 md:mt-16 md:space-y-12">
          {SKILL_GROUPS.map((group) => (
            <Seen
              key={group.id}
              className="set-row grid gap-x-8 gap-y-0.5 md:grid-cols-12 md:items-baseline"
            >
              <dt className="text-violet md:col-span-3">{group.category}</dt>
              <dd className="font-display text-[clamp(1.375rem,3.2vw,2.75rem)] font-light leading-tight md:col-span-9">
                {group.items.map((item, i) => (
                  <Fragment key={item}>
                    <span
                      className="set-item whitespace-nowrap"
                      style={{ '--i': i } as CSSProperties}
                    >
                      {item}
                      {i < group.items.length - 1 && ','}
                    </span>{' '}
                  </Fragment>
                ))}
              </dd>
            </Seen>
          ))}
        </dl>
      </div>
    </section>
  );
}
