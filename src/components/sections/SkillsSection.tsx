import { Fragment } from 'react';
import { SKILL_GROUPS } from '../../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section pb-0!"
    >
      <div className="wrap">
        <h2 id="skills-heading" className="section-title">
          What I work with
        </h2>
        <dl className="mt-12 space-y-10 md:mt-16 md:space-y-12">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid gap-x-8 gap-y-2 md:grid-cols-12 md:items-baseline"
            >
              <dt className="text-violet md:col-span-3">{group.category}</dt>
              <dd className="font-display text-[clamp(1.625rem,3.2vw,2.75rem)] font-light leading-tight md:col-span-9">
                {group.items.map((item, i) => (
                  <Fragment key={item}>
                    <span className="whitespace-nowrap">
                      {item}
                      {i < group.items.length - 1 && ','}
                    </span>{' '}
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
