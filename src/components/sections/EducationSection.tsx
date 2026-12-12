import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="section-spacing relative bg-[linear-gradient(180deg,#241426_0%,#2E223A_60%,#241426_100%)] text-cream"
    >
      <div aria-hidden="true" className="sunset-divider absolute inset-x-0 top-0" />

      <div className="editorial-container">
        <SectionHeader
          kicker="SECTION 06 // ACADEMIC ARCHIVE"
          title="THE FOUNDATION."
          description="Academic grounding in computer science engineering and secondary studies."
        />

        {/* Minimal Editorial Archive Rows (No Generic Cards) */}
        <div className="border-t border-white/15">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.id} delayMs={idx * 90}>
              <article className="grid gap-6 border-b border-white/15 py-9 sm:py-12 md:grid-cols-12 md:items-baseline">
                <div className="md:col-span-3 flex items-center gap-3 text-peach">
                  <GraduationCap className="h-4 w-4 text-coral" aria-hidden="true" />
                  <span className="font-condensed text-xs tracking-[0.24em] uppercase">
                    {edu.level}
                  </span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-cream">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 font-editorial italic text-lg sm:text-xl text-miami">
                    {edu.institution}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <p className="text-[10px] tracking-[0.24em] uppercase text-cream/55 font-condensed">
                    ACADEMIC STATUS
                  </p>
                  <p className="mt-1 text-sm font-semibold tracking-[0.12em] uppercase text-gold">
                    {edu.status}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
