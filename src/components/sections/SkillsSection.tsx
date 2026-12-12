import { useState } from 'react';
import { SKILL_GROUPS } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<string>('all');

  const visibleGroups =
    activeGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeGroup);

  return (
    <section
      id="skills"
      aria-label="Creative Toolkit and Skills"
      className="section-spacing relative border-t border-ink/12 bg-cream text-ink"
    >
      <div className="editorial-container">
        <SectionHeader
          kicker="SECTION 03 // SKILLS INDEX"
          title="MY CREATIVE TOOLKIT."
          description="Technical foundations in programming and web architecture alongside visual design and media production."
          theme="light"
        />

        {/* Editorial Filter Bar */}
        <Reveal className="mb-10 md:mb-12">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className={`px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase transition-colors border ${
                activeGroup === 'all'
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/20 bg-transparent text-ink/75 hover:border-ink hover:text-ink'
              }`}
            >
              ALL DISCIPLINES
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase transition-colors border ${
                  activeGroup === group.id
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/20 bg-transparent text-ink/75 hover:border-ink hover:text-ink'
                }`}
              >
                {group.index} — {group.category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Magazine-Inspired Typographic Index (No Generic Cards) */}
        <div className="border-t border-ink/20">
          {visibleGroups.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 80}>
              <article className="group grid gap-6 border-b border-ink/18 py-10 sm:py-12 md:grid-cols-12 md:items-baseline">
                {/* Large Category Label */}
                <div className="md:col-span-5">
                  <p className="font-condensed text-sm tracking-[0.24em] text-palm/75">
                    INDEX // {group.index}
                  </p>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-ink">
                    {group.index} — {group.category}
                  </h3>
                  <p className="mt-2 font-editorial italic text-sm sm:text-base text-ink/65">
                    {group.subtitle}
                  </p>
                </div>

                {/* Editorial Skill Typographic Grid */}
                <div className="md:col-span-7">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 list-none p-0 m-0">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-b border-ink/12 pb-3 transition-colors duration-300 group-hover:border-ink/25"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                        />
                        <span className="text-base sm:text-lg font-medium text-ink">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
