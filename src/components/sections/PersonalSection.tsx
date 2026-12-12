import { Globe2, MapPin } from 'lucide-react';
import realPortrait from '../../assets/kanimozhi-portrait.jpg';
import { PERSONAL_DETAILS } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function PersonalSection() {
  return (
    <section
      id="personal"
      aria-label="Personal Details and Languages"
      className="section-spacing relative bg-paper text-ink"
    >
      <div className="editorial-container">
        <SectionHeader
          kicker="SECTION 08 // PERSONAL TOUCH"
          title="ROOTS & VOICE."
          description="Identity, languages, and the cultural perspective behind the craft."
          theme="light"
        />

        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Editorial Visual Frame (Left) */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="group relative aspect-[4/5] w-full overflow-hidden border border-ink/20 bg-palm shadow-[0_24px_70px_rgba(23,21,21,0.16)]">
                <img
                  src={realPortrait}
                  alt="Editorial portrait of Kanimozhi M"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(56,43,69,0.28)_0%,transparent_30%,transparent_66%,rgba(36,20,38,0.85)_100%)]"
                />

                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 text-[10px] tracking-[0.24em] uppercase text-cream/90 font-condensed">
                  <span>EDITORIAL FRAME // 02</span>
                  <span>MADURAI</span>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/15 bg-plum/65 backdrop-blur-[2px] px-5 py-3 text-[10px] tracking-[0.22em] uppercase text-gold">
                  <span>KANIMOZHI M</span>
                  <span>MADURAI, INDIA</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial Content & Languages (Right) */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal delayMs={100}>
              <p className="text-xl sm:text-2xl leading-relaxed text-ink font-medium">
                {PERSONAL_DETAILS.editorialNote}
              </p>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="border-y border-ink/15 py-6">
                <div className="flex items-center gap-2.5 text-ink/60">
                  <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
                  <span className="text-xs tracking-[0.24em] uppercase font-condensed">
                    LOCATION
                  </span>
                </div>
                <p className="mt-2 font-display text-3xl sm:text-4xl text-ink">
                  {PERSONAL_DETAILS.location}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={220}>
              <div>
                <p className="editorial-kicker mb-4 flex items-center gap-2.5 text-ink/60">
                  <Globe2 className="h-4 w-4 text-coral" aria-hidden="true" />
                  LANGUAGES
                </p>
                <div className="grid gap-5 sm:grid-cols-2">
                  {PERSONAL_DETAILS.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between border border-ink/15 bg-cream px-5 py-5 transition-colors hover:border-coral"
                    >
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl text-ink">
                          {lang.name}
                        </h3>
                        <p className="mt-1 text-xs tracking-[0.16em] uppercase text-ink/65">
                          {lang.proficiency}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-editorial text-2xl text-palm/75"
                      >
                        {lang.scriptSample}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
